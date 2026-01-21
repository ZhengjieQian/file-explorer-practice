# File System Explorer - Practice Exercise

## 📋 Project Overview
Building a File System Explorer for a CRM platform with cascading selection functionality.

## 🎯 Requirements

### 1. Render the Tree
Update the `FileNode` component to recursively display folders and files from the data structure.

### 2. Toggle Folders
- Clicking on a folder (icon or name) should expand or collapse it
- Files do not need to expand (they have no children)

### 3. Selection with Cascading Logic (Core Feature)
Add a checkbox to each item with the following behavior:

**Cascading Select Rules:**
- When a folder is selected → **all descendants** (children, grandchildren, etc.) are automatically selected
- When a folder is unselected → **all descendants** are automatically unselected
- Store selected IDs efficiently

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Run Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

## 📁 Project Structure
```
frontend_ui_study/
├── public/
│   └── index.html
├── src/
│   ├── App.tsx          # Main component (implement here)
│   ├── data.ts          # File system data structure
│   ├── types.ts         # TypeScript interfaces
│   ├── index.tsx        # Entry point
│   └── styles.css       # Provided styles
├── package.json
├── tsconfig.json
└── README.md
```

## 💡 Implementation Hints

### State Management
- Use `useState` for tracking:
  - Which folders are expanded/collapsed
  - Which items are selected (store IDs efficiently)

### Cascading Selection Algorithm
Think about:
- How to recursively collect all descendant IDs when selecting a folder
- How to efficiently update the selection state
- Whether to use a `Set` for O(1) lookup and unique IDs

### Component Structure
The `FileNode` component should handle:
- Displaying folder/file icon
- Expand/collapse toggle (for folders)
- Checkbox with cascading behavior
- Recursively rendering children

## 🎨 Styling
Basic styles are already provided in `styles.css`. You can extend them as needed.

## 📝 Notes
- The data structure is defined in `src/data.ts`
- TypeScript interfaces are in `src/types.ts`
- Focus on the core logic - the UI foundation is ready

## ✅ Success Criteria
- [ ] Tree structure renders correctly
- [ ] Folders can be expanded/collapsed
- [ ] Checkboxes appear on all items
- [ ] Selecting a folder selects all descendants
- [ ] Unselecting a folder unselects all descendants
- [ ] Selected state is tracked efficiently

---

**Good luck with your practice! 🚀**
