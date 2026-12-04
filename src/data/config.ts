import portfolio from "../../portfolio.config.json";
import type { PortfolioConfig } from "../types";

// Editor autocomplete comes from portfolio.schema.json. Build validation checks content and assets.
export const config = portfolio as PortfolioConfig;
