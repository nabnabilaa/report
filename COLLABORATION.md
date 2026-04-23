# Project Structure - Collaboration Ready 🤝

## New Modular File Structure

```
src/data/
├── masterTimeline.js          # Master timeline data
├── categories.js              # Filter categories
└── projects/
    ├── index.js              # Aggregates all projects
    ├── training/
    │   ├── smkn64.js
    │   └── ethicalHacking.js
    ├── development/
    │   ├── lmsMaxy.js
    │   ├── aitf.js
    │   └── binaKarya.js
    ├── aiData/
    │   ├── dataScraping.js
    │   ├── ragChatbot.js
    │   └── hrAssessment.js
    └── hr/
        ├── hrAutomation.js
        └── hrCandidate.js
```

## Benefits for Collaboration

### ✅ Minimal Merge Conflicts
- **Before**: 220+ lines in single file → High conflict risk
- **After**: Separate files per project → Low conflict risk

### ✅ Clear Ownership
Each developer can work on different projects without stepping on each other's toes:
- Developer A edits `training/smkn64.js`
- Developer B edits `development/aitf.js`
- **Result**: ZERO conflicts!

### ✅ Easy to Scale
Adding new project? Just create new file:
```bash
# New project by Developer C
src/data/projects/development/newProject.js
```

Then import in `projects/index.js`:
```javascript
import { newProject } from './development/newProject';
```

## Git Workflow Recommendation

### Branch Strategy
```
main            # Production
├─ develop      # Integration
   ├─ feature/add-training-project
   ├─ feature/update-aitf-timeline
   └─ bugfix/fix-slider
```

### Daily Workflow
```bash
# Morning - sync with team
git pull origin develop

# Work on your feature
# Edit only YOUR project file
vim src/data/projects/training/newTraining.js

# Commit small & often
git add .
git commit -m "feat(training): add new training project"

# Before push - sync again
git pull origin develop
git push origin feature/add-training-project
```

## Old File (Deprecated)

`src/data/januaryData.js` is now **DEPRECATED** but kept for reference.
All imports now use the new modular structure via `src/data/projects/index.js`.
