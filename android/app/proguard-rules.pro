# ProGuard rules for Hablamos Español 2027 (100% Native Kotlin + Jetpack Compose + Room)

# Preserve Room database entities and generated classes
-keep class * extends androidx.room.RoomDatabase { *; }
-keep @androidx.room.Entity class * { *; }

# Preserve data models
-keep class com.hablamos.app.data.** { *; }
-keep class com.hablamos.app.database.** { *; }
-keep class com.hablamos.app.MainActivity { *; }
-keep class com.hablamos.app.HablamosApp { *; }

# Keep Kotlin coroutines and Compose debug info clean
-dontwarn kotlinx.coroutines.**
-keepclassmembers class kotlin.Metadata {
    public <methods>;
}
