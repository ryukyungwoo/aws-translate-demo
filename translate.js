// translate.js
import { TranslateClient, TranslateTextCommand } from "@aws-sdk/client-translate";

const region = process.env.AWS_REGION || "ap-northeast-2";

const getArg = (k, d) => {
  const i = process.argv.indexOf(`--${k}`);
  return i !== -1 ? process.argv[i + 1] : d;
};

const src  = getArg("src", "en");   // 예: en | ja | zh | auto
const tgt  = getArg("tgt", "ko");   // 예: ko
const text = getArg("text", "");

if (!text) {
  console.log(`사용법:
  node translate.js --src <언어코드|auto> --tgt <언어코드> --text "<문장>"
  예) node translate.js --src en   --tgt ko --text "Hello ..."
      node translate.js --src ja   --tgt ko --text "こんにちは ..."
      node translate.js --src zh   --tgt ko --text "您好 ..."
      node translate.js --src auto --tgt ko --text "Bonjour ..."
`);
  process.exit(1);
}

(async () => {
  const client = new TranslateClient({ region });
  const res = await client.send(new TranslateTextCommand({
    SourceLanguageCode: src,      // 'auto' 가능
    TargetLanguageCode: tgt,
    Text: text,
  }));

  console.log("Source:", res.SourceLanguageCode);
  console.log("Target:", res.TargetLanguageCode);
  console.log("TranslatedText:\n" + res.TranslatedText);
})().catch(err => {
  console.error("에러:", err);
  process.exit(1);
});
