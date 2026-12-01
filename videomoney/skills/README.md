# Скиллы для ИИ-агентов

Скилл это папка с файлом `SKILL.md`, которую агент (Claude Code, Codex, Cursor и другие) подгружает, когда задача подходит под описание.

| Папка | Что это |
| --- | --- |
| `flat-noir-style/` | Скилл этого набора: правила стиля, работа с шаблоном, проверка кадра. Внутри копия `STYLE_GUIDE.md` и палитры, чтобы скилл работал отдельно от набора. |
| `remotion-best-practices/` | Официальный скилл Remotion версии 4.0.542 без изменений: создание проекта, разметка, анимация, титры, звук, рендер. |

## Установка

Скопируйте обе папки в каталог скиллов вашего проекта. Его расположение зависит от агента: у Claude Code это `.claude/skills/`, у многих других `.agents/skills/`. Если не уверены, сверьтесь с документацией агента.

```bash
mkdir -p .claude/skills
cp -r skills/flat-noir-style skills/remotion-best-practices .claude/skills/
```

Скилл стиля рассчитывает, что в проекте лежит `remotion-template/` из этого набора (или его содержимое в корне проекта).

## Обновление официального скилла

```bash
npx skills add remotion-dev/skills
```

Версию скилла держите равной версии Remotion в `package.json`. Сам Remotion обновляется командой `npx remotion upgrade`.

## Происхождение

`remotion-best-practices/` скопирован из <https://github.com/remotion-dev/skills> (папка `skills/remotion-best-practices`, коммит `1af7e69a` от 9 ноября 2026 года). В этом репозитории нет файла лицензии; Remotion публикует скиллы для установки в проекты пользователей. Сам Remotion распространяется по своей лицензии: <https://www.remotion.dev/docs/license>.
