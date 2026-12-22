# ProGuard rules for Hablamos Español 2027 (100% Native Kotlin + Jetpack Compose + Room)

# Preserve Room database entities and generated classes
-keep class * extends androidx.room.RoomDatabase { *; }
-keep @androidx.room.Entity class * { *; }

# Preserve data models
-keep class com.hablamos.learnspanish.data.** { *; }
-keep class com.hablamos.learnspanish.database.** { *; }
-keep class com.hablamos.learnspanish.MainActivity { *; }
-keep class com.hablamos.learnspanish.HablamosApp { *; }

# Keep Kotlin coroutines and Compose debug info clean
-dontwarn kotlinx.coroutines.**
-keepclassmembers class kotlin.Metadata {
    public <methods>;
}
