# 🔡 Title Case Converter

A lightweight, zero-dependency JavaScript utility that converts any string into proper Title Case — capitalizing the first letter of every word.

---

## ✨ Features

- Converts strings to Title Case in a single function call
- No dependencies, no setup
- Works in any JavaScript environment (browser, Node.js, Deno)
- Clean functional approach using `map` and arrow functions

---

## 📦 Usage

Copy the function directly into your project:

```js
function titleCase(str) {
  const words = str.toLowerCase().split(' ');
  const capitalizeWord = word => word.charAt(0).toUpperCase() + word.slice(1);
  return words.map(capitalizeWord).join(' ');
}
```

---

## 🚀 Examples

```js
titleCase("hello world");
// → "Hello World"

titleCase("the quick brown fox");
// → "The Quick Brown Fox"

titleCase("jAVAsCRIPT iS aWeSoMe");
// → "Javascript Is Awesome"

titleCase("SCREAMING CAPS");
// → "Screaming Caps"
```

---

## 🛠️ How It Works

| Step | What happens |
|------|-------------|
| `str.toLowerCase()` | Normalizes the entire string to lowercase |
| `.split(' ')` | Splits the string into an array of words |
| `capitalizeWord` | Uppercases the first character and keeps the rest |
| `.map(capitalizeWord)` | Applies the transformation to every word |
| `.join(' ')` | Reassembles the words into a single string |

---

## ⚠️ Limitations

- Splits only on single spaces — multiple consecutive spaces may produce unexpected results
- Does not handle smart/special title casing rules (e.g., keeping articles like *"a"*, *"the"*, *"of"* lowercase)
- Does not account for punctuation attached to words (e.g., `"hello,world"` won't split at the comma)

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open an [issue](../../issues) or submit a pull request.

---

> Made with ❤️ for clean strings everywhere.
