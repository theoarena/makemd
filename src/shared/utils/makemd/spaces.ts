import { ISuperstate } from "shared/types/superstate";

/**
 * Collapses all spaces and folders or expands the active focus's root spaces.
 */
export const toggleAllSections = (
  superstate: ISuperstate,
  collapse: boolean
) => {
  const spaces =
    superstate.focuses[superstate.settings.currentWaypoint]?.paths ?? [];
  superstate.settings.expandedSpaces = collapse ? [] : spaces;
  superstate.saveSettings();
};
