function quotedTitle(title: string): string {
  return `'${title.replace(/'/g, "''")}'`
}

/** Read all rows after the header, including catalogs larger than 499 rows. */
export function sheetDataRange(title: string): string {
  return `${quotedTitle(title)}!A2:Z`
}

/** Read the header row and every data row, for tabs parsed by column name. */
export function sheetRangeWithHeader(title: string): string {
  return `${quotedTitle(title)}!A1:Z`
}
