interface TranslateOptions {
  sourceLang?: string
}

export async function translateTexts(
  texts: string[],
  targetLang: string,
  options?: TranslateOptions
): Promise<string[]> {
  return texts
}
