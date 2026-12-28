import friday from "./friday";
import sunday from "./sunday";
import monday from "./monday";
import tuesday from "./tuesday";

export function useKermisTheme(day) {
  return {
    vrijdag: friday,
    zondag: sunday,
    maandag: monday,
    dinsdag: tuesday,
  }[day];
}
