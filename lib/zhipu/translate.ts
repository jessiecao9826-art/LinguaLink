interface TranslateParams {
  text: string;
  source_lang: 'zh' | 'en';
  target_lang: 'zh' | 'en';
}

interface TranslateResult {
  translated_text: string;
}

export async function translateWithZhipu({ text, source_lang, target_lang }: TranslateParams): Promise<TranslateResult> {
  const apiKey = process.env.ZHIPU_API_KEY;
  if (!apiKey) {
    throw new Error('ZHIPU_API_KEY is not set');
  }

  const langMap: Record<string, string> = { zh: '中文', en: '英文' };
  const prompt = `将以下${langMap[source_lang]}翻译成${langMap[target_lang]}，只返回翻译结果，不要解释：\n\n${text}`;

  const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'glm-4-flash',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
    }),
  });

  if (!response.ok) {
    throw new Error(`Zhipu API error: ${response.status}`);
  }

  const data = await response.json();
  const translatedText = data.choices?.[0]?.message?.content?.trim() || '';

  return { translated_text: translatedText };
}