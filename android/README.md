# Hablamos Español 2027 — 100% Native Android Studio Project

This directory is a **100% native Android application** built with:
- **Kotlin 2.0.0**
- **Jetpack Compose + Material 3**
- **Navigation Compose** (Native TopAppBar, Bottom NavigationBar, Detail & Quiz routes)
- **Android ViewModel + StateFlow**
- **Room Database (SQLite)** for 100% offline storage of lessons, quizzes, vocabulary, and progress
- **Android TextToSpeech** for offline Spanish pronunciation

## Architecture Guarantees
- 100% native Kotlin UI rendered directly with Jetpack Compose and Material 3
- Offline local data stored strictly as JSON seeds loaded into Room SQLite
- Works completely offline (including Airplane Mode) with zero network permissions
- Zero in-app APK download buttons or external browser launchers
- Screenshots and screen recording explicitly enabled (`window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)`)

## Project Structure
- `app/src/main/AndroidManifest.xml`
- `app/src/main/java/com/hablamos/app/HablamosApp.kt`
- `app/src/main/java/com/hablamos/app/MainActivity.kt`
- `app/src/main/java/com/hablamos/app/data/` (`Models.kt`, `LearningRepository.kt`)
- `app/src/main/java/com/hablamos/app/database/` (`Entities.kt`, `HablamosDao.kt`, `HablamosDatabase.kt`)
- `app/src/main/java/com/hablamos/app/viewmodel/` (`HablamosViewModel.kt`)
- `app/src/main/java/com/hablamos/app/ui/theme/` (`Theme.kt`)
- `app/src/main/java/com/hablamos/app/ui/screens/` (`HomeScreen.kt`, `LessonsScreen.kt`, `LessonDetailScreen.kt`, `QuizScreen.kt`, `VocabularyScreen.kt`, `ProgressScreen.kt`)
- `app/src/main/assets/data/` (`grammar_140.json`, `vocabulary_seed.json`)
- `app/src/main/res/` (strings, colors, styles, launcher icons)

## Build APK in Android Studio
1. Open the `android/` folder in Android Studio (JDK 17, Android SDK 34).
2. Let Gradle sync.
3. Build via **Build → Build Bundle(s) / APK(s) → Build APK(s)** or run:
   ```bash
   ./gradlew assembleRelease
   ```
