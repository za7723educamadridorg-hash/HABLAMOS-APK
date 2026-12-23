# ProGuard rules for Hablamos Fácil (100% Native Kotlin + Jetpack Compose + Room)

# Preserve Room database entities and generated classes
-keep class * extends androidx.room.RoomDatabase { *; }
-keep @androidx.room.Entity class * { *; }

# Preserve data models
-keep class org.facilespanol.academy2027.data.** { *; }
-keep class org.facilespanol.academy2027.database.** { *; }
-keep class org.facilespanol.academy2027.MainActivity { *; }
-keep class org.facilespanol.academy2027.HablamosApp { *; }

# Keep Kotlin coroutines and Compose debug info clean
-dontwarn kotlinx.coroutines.**
-keepclassmembers class kotlin.Metadata {
    public <methods>;
}
