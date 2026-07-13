import { promises as fs } from 'fs';
import path from 'path';
import { PortfolioData } from '../type/data';

export const dataService = {
  /**
   * Fetches the portfolio data from the local JSON file.
   * This should only be called from Server Components.
   */
  async getPortfolioData(): Promise<PortfolioData> {
    const jsonDirectory = path.join(process.cwd(), 'public');
    const fileContents = await fs.readFile(jsonDirectory + '/data.json', 'utf8');
    return JSON.parse(fileContents) as PortfolioData;
  }
};
