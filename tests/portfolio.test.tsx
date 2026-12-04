import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import App from "../src/App";
import { config } from "../src/data/config";
import { publishedProjects } from "../src/data/projects";
import ProjectCard from "../src/components/projects/ProjectCard";

afterEach(cleanup);
function renderPage(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <MotionConfig reducedMotion="always">
        <App />
      </MotionConfig>
    </MemoryRouter>,
  );
}

describe("Portfolio visitor journeys", () => {
  it("renders configured content, actual project assets and CV downloads", () => {
    const { container } = renderPage();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
      config.hero.name,
    );
    expect(screen.getByText(config.profile.intro)).toBeTruthy();
    for (const project of publishedProjects)
      expect(
        screen.getByRole("heading", {
          level: 3,
          name: new RegExp(project.title),
        }),
      ).toBeTruthy();
    expect(
      screen
        .getAllByRole("link", { name: /Download CV/ })
        .every((link) => link.getAttribute("href") === "/cv.pdf"),
    ).toBe(true);
    const ids = [...container.querySelectorAll("[id]")].map(
      (element) => element.id,
    );
    expect(new Set(ids).size).toBe(ids.length);
    for (const link of container.querySelectorAll('a[target="_blank"]')) {
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    }
  });

  it("filters projects, handles an empty category and restores all projects", async () => {
    const user = userEvent.setup();
    renderPage();
    await user.click(screen.getByRole("button", { name: "Data Engineering" }));
    expect(await screen.findByText("More work is taking shape.")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: /Shoply/ })).toBeNull();
    expect(
      screen
        .getByRole("button", { name: "Data Engineering" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    await user.click(screen.getByRole("button", { name: "View all projects" }));
    expect(await screen.findByRole("heading", { name: /Shoply/ })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "DevOps" }));
    expect(await screen.findByRole("heading", { name: /Rently/ })).toBeTruthy();
    expect(
      screen.queryByRole("heading", { name: /Booking Application/ }),
    ).toBeNull();
  });

  it.each(publishedProjects)(
    "opens the $title route and its configured links",
    async (project) => {
      renderPage(`/projects/${project.slug}`);
      expect(
        await screen.findByRole("heading", { level: 1, name: project.title }),
      ).toBeTruthy();
      expect(screen.getByText(project.overview!)).toBeTruthy();
      expect(
        screen.getByRole("heading", { name: "System architecture" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("link", { name: /Live demo/ }).getAttribute("href"),
      ).toBe(project.liveUrl);
      expect(
        screen.getByRole("link", { name: "All projects" }).getAttribute("href"),
      ).toBe("/#work");
    },
  );

  it.each(["/unknown-page", "/projects/missing"])(
    "shows a useful 404 for %s",
    async (path) => {
      renderPage(path);
      expect(
        await screen.findByRole("heading", { name: "A little off track." }),
      ).toBeTruthy();
      expect(screen.getByRole("link", { name: "Back to home" })).toBeTruthy();
    },
  );

  it("closes the mobile menu with Escape and after section navigation", async () => {
    const user = userEvent.setup();
    renderPage();
    const button = screen.getByRole("button", { name: "Open navigation" });
    await user.click(button);
    expect(
      screen.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeTruthy();
    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).toBeNull();
    expect(document.activeElement).toBe(button);
    await user.click(button);
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Mobile navigation" }),
      ).getByRole("link", { name: "Projects & Work" }),
    );
    expect(
      screen.queryByRole("navigation", { name: "Mobile navigation" }),
    ).toBeNull();
  });

  it("renders a project with no external links without broken controls", () => {
    render(
      <MemoryRouter>
        <ProjectCard
          project={{
            ...publishedProjects[0],
            githubUrl: undefined,
            liveUrl: undefined,
          }}
        />
      </MemoryRouter>,
    );
    expect(
      screen.queryByRole("link", { name: /Live demo|Source code/ }),
    ).toBeNull();
    expect(
      screen.getByRole("link", { name: /View Shoply project details/ }),
    ).toBeTruthy();
  });

  it("copies the configured email address and announces success", async () => {
    const user = userEvent.setup();
    const write = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue();
    renderPage();
    await user.click(
      screen.getByRole("button", { name: "Copy email address" }),
    );
    expect(write).toHaveBeenCalledWith(config.profile.email);
    expect(screen.getByRole("status").textContent).toBe("Copied!");
  });
});
