# ink-rogue 项目约定

## Agent skills

### Issue tracker

本地 Markdown：规格与任务单存放在 `.scratch/<feature>/`。详见 `docs/agents/issue-tracker.md`。

### Triage labels

沿用默认五角色标签，标签名与角色名一致。详见 `docs/agents/triage-labels.md`。

### Domain docs

单上下文：仓库根目录 `GLOSSARY.md` + `docs/adr/`。详见 `docs/agents/domain.md`。

## 静态资源版本

`index.html` 以 `?v=` 参数引用 `style.css` 与 `game.js`。修改这两个文件后，同步递增 `index.html` 中的版本号；否则浏览器（尤其 `python -m http.server` 下）可能沿用旧缓存，出现新 HTML 配旧 CSS 的样式错乱。
