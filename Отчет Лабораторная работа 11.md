# Отчет по лабораторной работе № 11

**Тема:** Фильтры

**Название:** Статические и динамические фильтры для рисунков и текста

## Цель работы

Научиться применять к рисункам и тексту на веб-странице статические фильтры (поворот, отражение, увеличение, прозрачность) и динамический фильтр (плавное проявление второго рисунка), управлять размером рисунка с помощью выпадающего списка и обеспечить корректное отображение страницы в различных браузерах.

## Задание

1. Имеется рисунок и текст. При помощи радиопереключателей к ним применяются различные статические фильтры: поворот на определённый угол, отражение, увеличение, прозрачность. Обеспечить возможность просмотра в различных браузерах.
2. Вставить рисунок. Рядом разместить выпадающий список с возможными размерами рисунка. При выборе значения размер рисунка изменяется.
3. Имеется рисунок. При щелчке по нему проявляется второй рисунок с динамическим фильтром. Повторный щелчок восстанавливает первый рисунок.

## Реализация

| Блок на странице | Что происходит | Использованные средства |
|---|---|---|
| Статические фильтры | Радиопереключатели: без фильтра, поворот на 30°, отражение по горизонтали, отражение по вертикали, увеличение в 1,5 раза, прозрачность 40%. Фильтр применяется к блоку с рисунком и текстом | `onclick`, `style.transform` (`rotate`, `scaleX(-1)`, `scaleY(-1)`, `scale`), `style.opacity`, оператор `switch` |
| Размер рисунка | Выпадающий список с размерами 150, 250, 350 и 450 px, высота рисунка меняется пропорционально | `onchange`, `select.value`, `style.width` |
| Динамический фильтр | При щелчке по первому рисунку второй плавно проявляется (прозрачность от 0 до 1) с эффектом размытия, который исчезает по ходу проявления. Повторный щелчок плавно возвращает первый рисунок | `onclick`, `style.opacity`, `filter: blur()`, `transform: scale()`, CSS-переходы `transition` |

## Просмотр в различных браузерах

- Свойства `transform`, `filter` и `transition` заданы с префиксами `-webkit-` в таблице стилей, а из скрипта значения записываются функцией `setStyle()` сразу для вариантов `transform`, `WebkitTransform`, `MozTransform`, `msTransform` и `OTransform`. Так фильтры работают в браузерах разных семейств и версий.
- Для прозрачности помимо `opacity` записывается фильтр `alpha(opacity=...)`, который понимали старые версии Internet Explorer; современные браузеры его игнорируют.

## Структура проекта

| Файл | Назначение |
|---|---|
| `index.html` | Страница с тремя блоками |
| `style.css` | Оформление страницы и переходы для динамического фильтра |
| `script.js` | Применение фильтров, смена размера и проявление второго рисунка |
| `picture1.png`, `picture2.png` | Первый (дневной) и второй (ночной) рисунки |

## Исходный код

### index.html

```html
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Лабораторная работа № 11. Фильтры</title>
<link rel="stylesheet" type="text/css" href="style.css">
</head>
<body>
<div class="page">
<h1>Фильтры</h1>
<p class="note">Статические и динамические фильтры для рисунков и текста.</p>

<section class="task">
<h2>Статические фильтры</h2>
<p class="caption">Выберите фильтр переключателем: он применяется и к рисунку, и к тексту.</p>
<form name="staticForm" onsubmit="return false">
<div class="options">
<label><input type="radio" name="flt" value="none" checked onclick="applyFilter(this.value)"> Без фильтра</label>
<label><input type="radio" name="flt" value="rotate" onclick="applyFilter(this.value)"> Поворот на 30°</label>
<label><input type="radio" name="flt" value="flipH" onclick="applyFilter(this.value)"> Отражение по горизонтали</label>
<label><input type="radio" name="flt" value="flipV" onclick="applyFilter(this.value)"> Отражение по вертикали</label>
<label><input type="radio" name="flt" value="zoom" onclick="applyFilter(this.value)"> Увеличение в 1,5 раза</label>
<label><input type="radio" name="flt" value="alpha" onclick="applyFilter(this.value)"> Прозрачность 40%</label>
</div>
</form>
<div class="stage">
<div id="fxbox">
<img id="pic1" src="picture1.png" alt="Домик у холмов">
<p id="text1">Фильтры для рисунка и текста</p>
</div>
</div>
</section>

<section class="task">
<h2>Размер рисунка</h2>
<p class="caption">Выберите размер в списке: рисунок изменится, сохранив пропорции.</p>
<form name="sizeForm" onsubmit="return false">
<div class="size-area">
<div class="size-pic"><img id="pic2" src="picture1.png" alt="Домик у холмов"></div>
<div class="size-select">
<label for="sizeList">Размер рисунка</label>
<select id="sizeList" name="sizeList" onchange="resizePicture()">
<option value="150">Маленький, 150 px</option>
<option value="250" selected>Средний, 250 px</option>
<option value="350">Большой, 350 px</option>
<option value="450">Очень большой, 450 px</option>
</select>
</div>
</div>
</form>
</section>

<section class="task">
<h2>Динамический фильтр</h2>
<p class="caption">Щёлкните по рисунку: второй рисунок плавно проявляется с эффектом размытия. Повторный щелчок возвращает первый рисунок.</p>
<div class="reveal" id="reveal" onclick="toggleSecond()">
<img id="first" src="picture1.png" alt="Дневной рисунок">
<img id="second" src="picture2.png" alt="Ночной рисунок">
</div>
<p class="line">Сейчас показан: <strong id="shown">рисунок 1</strong></p>
</section>

</div>
<script src="script.js"></script>
</body>
</html>
```

### style.css

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: "Segoe UI", Arial, sans-serif;
  background: #e9edf2;
  color: #1f2933;
  line-height: 1.5;
}

.page {
  max-width: 740px;
  margin: 28px auto;
  padding: 28px 34px 34px;
  background: #ffffff;
  border-radius: 6px;
  border-top: 6px solid #264653;
  box-shadow: 0 2px 10px rgba(31, 41, 51, 0.12);
}

h1 { margin: 0 0 6px; font-size: 26px; color: #264653; }
h2 { margin: 0 0 6px; font-size: 20px; color: #264653; }

.note { margin: 0 0 22px; color: #5b6770; }

.task {
  margin-bottom: 24px;
  padding: 18px 20px 20px;
  border: 1px solid #c9d1d9;
  border-radius: 4px;
}

.caption { margin: 0 0 12px; color: #5b6770; }

.line { margin: 10px 0 0; }

.options label {
  display: inline-block;
  margin: 0 18px 6px 0;
}

.stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  margin-top: 10px;
  overflow: hidden;
  background: #f2f5f8;
  border: 1px solid #c9d1d9;
  border-radius: 4px;
}

.stage #fxbox {
  display: flex;
  flex-direction: column;
  align-items: center;
  -webkit-transition: -webkit-transform 0.4s, opacity 0.4s;
  transition: transform 0.4s, opacity 0.4s;
}

.stage img {
  width: 240px;
  height: auto;
  border: 3px solid #264653;
  border-radius: 4px;
}

.stage p {
  width: 246px;
  margin: 14px 0 0;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #264653;
}

.size-area {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  align-items: flex-start;
}

.size-pic {
  flex: 1;
  min-width: 200px;
  overflow-x: auto;
  padding: 6px;
  background: #f2f5f8;
  border: 1px solid #c9d1d9;
  border-radius: 4px;
}

.size-pic img {
  display: block;
  width: 250px;
  height: auto;
  border: 3px solid #264653;
  border-radius: 4px;
}

.size-select { width: 220px; }

.size-select label { display: block; margin-bottom: 6px; font-weight: 600; }

.size-select select {
  width: 100%;
  padding: 9px 10px;
  border: 1px solid #aeb8c2;
  border-radius: 4px;
  font: inherit;
  background: #fff;
}

.reveal {
  position: relative;
  width: 100%;
  max-width: 520px;
  overflow: hidden;
  border: 3px solid #264653;
  border-radius: 4px;
  cursor: pointer;
}

.reveal img {
  display: block;
  width: 100%;
  height: auto;
}

.reveal #second {
  position: absolute;
  top: 0;
  left: 0;
  opacity: 0;
  -webkit-filter: blur(14px);
  filter: blur(14px);
  -webkit-transform: scale(1.12);
  transform: scale(1.12);
  -webkit-transition: opacity 1.6s, -webkit-filter 1.6s, -webkit-transform 1.6s;
  transition: opacity 1.6s, filter 1.6s, transform 1.6s;
}

@media (max-width: 560px) {
  .page { margin: 0; padding: 20px 16px 28px; border-radius: 0; }
  .task { padding: 14px 12px 16px; }
  .size-select { width: 100%; }
  .stage { height: 360px; }
}
```

### script.js

```javascript
var prefixes = ["", "Webkit", "Moz", "ms", "O"];

function setStyle(el, prop, value) {
  var name = prop.charAt(0).toUpperCase() + prop.slice(1);
  for (var i = 0; i < prefixes.length; i++) {
    var key = prefixes[i] === "" ? prop : prefixes[i] + name;
    el.style[key] = value;
  }
}

function setOpacity(el, value) {
  el.style.opacity = value;
  el.style.filter = "alpha(opacity=" + Math.round(value * 100) + ")";
}

function applyFilter(kind) {
  var targets = [document.getElementById("fxbox")];
  var transform = "none";
  var opacity = 1;

  switch (kind) {
    case "rotate":
      transform = "rotate(30deg)";
      break;
    case "flipH":
      transform = "scaleX(-1)";
      break;
    case "flipV":
      transform = "scaleY(-1)";
      break;
    case "zoom":
      transform = "scale(1.5)";
      break;
    case "alpha":
      opacity = 0.4;
      break;
  }

  for (var i = 0; i < targets.length; i++) {
    setStyle(targets[i], "transform", transform);
    setOpacity(targets[i], opacity);
  }
}

function resizePicture() {
  var size = document.forms["sizeForm"].elements["sizeList"].value;
  document.getElementById("pic2").style.width = size + "px";
}

var secondShown = false;

function toggleSecond() {
  var second = document.getElementById("second");
  secondShown = !secondShown;
  if (secondShown) {
    setOpacity(second, 1);
    setStyle(second, "filter", "blur(0px)");
    setStyle(second, "transform", "scale(1)");
    document.getElementById("shown").innerHTML = "рисунок 2";
  } else {
    setOpacity(second, 0);
    setStyle(second, "filter", "blur(14px)");
    setStyle(second, "transform", "scale(1.12)");
    document.getElementById("shown").innerHTML = "рисунок 1";
  }
}
```

## Вывод

В ходе работы реализованы статические фильтры (поворот, отражение, увеличение, прозрачность), переключаемые радиокнопками, изменение размера рисунка с помощью выпадающего списка и динамический фильтр, при котором по щелчку второй рисунок плавно проявляется и так же плавно скрывается при повторном щелчке. Для работы в разных браузерах использованы префиксы свойств и запись стилей из скрипта для всех вариантов.
