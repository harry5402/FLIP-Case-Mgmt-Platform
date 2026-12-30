// "# of Defendants" shown on the litigation docket.
// A typed number is stored in litigation_case_state.docket_defendant_count and wins over the
// automatic count of the case's defendant records. NULL means "use the automatic count".

const MAX_COUNT = 1000000;

// undefined = leave as is; null or "" = back to the automatic count; otherwise a whole number >= 0.
const parseDefendantCount = (value) => {
  if (value === undefined) return { change: false };
  if (value === null || value === "") return { change: true, count: null };
  const count = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  if (!Number.isInteger(count) || count < 0 || count > MAX_COUNT) {
    return { error: "Number of defendants must be a whole number, 0 or more." };
  }
  return { change: true, count };
};

const saveDefendantCount = async (query, caseId, count) => {
  if (count === null) {
    await query(
      `UPDATE litigation_case_state SET docket_defendant_count = NULL WHERE case_id = $1`,
      [caseId]
    );
    return;
  }
  await query(
    `INSERT INTO litigation_case_state (case_id, archived, docket_defendant_count)
     VALUES ($1, FALSE, $2)
     ON CONFLICT (case_id)
     DO UPDATE SET docket_defendant_count = EXCLUDED.docket_defendant_count`,
    [caseId, count]
  );
};

module.exports = { parseDefendantCount, saveDefendantCount };
