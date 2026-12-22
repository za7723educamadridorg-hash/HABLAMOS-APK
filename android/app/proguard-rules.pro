# ProGuard rules for Hablamos Fácil (100% Native Kotlin + Jetpack Compose + Room)

# Preserve Room database entities and generated classes
-keep class * extends androidx.room.RoomDatabase { *; }
-keep @androidx.room.Entity class * { *; }

# Preserve data models
-keep class app.hablamosfacil.espanol.data.** { *; }
-keep class app.hablamosfacil.espanol.database.** { *; }
-keep class app.hablamosfacil.espanol.MainActivity { *; }
-keep class app.hablamosfacil.espanol.HablamosApp { *; }

# Keep Kotlin coroutines and Compose debug info clean
-dontwarn kotlinx.coroutines.**
-keepclassmembers class kotlin.Metadata {
    public <methods>;
}
