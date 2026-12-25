import { gamesPage } from "../_gameSite";

export const dynamic = "force-static";

export function GET() {
  return gamesPage(false, "low-tide");
}
