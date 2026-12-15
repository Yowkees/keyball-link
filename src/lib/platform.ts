// パソコンの OS をブラウザの情報から見分ける（表示の名前を OS に合わせるため）
// 2026-12-15 要望「Ctrl・Shift・Alt に加えて Win キーも同時押しにしたい」:
//   GUI はもともと選べたが、Windows の人には「GUI = Win キー」と分からなかった。
//   → Windows のときだけ「GUI」を「Win」と表示する。Mac は「OS に合わせて ⌘ と Ctrl を入れ替える」設定があり、
//     GUI のボタンが実際には Ctrl として働くことがあるので、「⌘」とは書かずに今のまま「GUI」にする
export const isWindowsPlatform = (): boolean =>
  typeof navigator !== 'undefined' && /Windows/i.test(navigator.userAgent);

// 修飾キー GUI の表示名（Windows: Win、それ以外: GUI）
export const guiName = (): string => (isWindowsPlatform() ? 'Win' : 'GUI');
