package org.facilespanol.academy2027.database

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

@Database(
    entities = [
        GrammarLessonEntity::class,
        LessonExampleEntity::class,
        QuizQuestionEntity::class,
        VocabWordEntity::class,
        StoryProgressEntity::class,
        LetterProgressEntity::class,
        PackLessonProgressEntity::class,
        SavedSentenceEntity::class,
        UserStatsEntity::class
    ],
    version = 3,
    exportSchema = true
)
abstract class HablamosDatabase : RoomDatabase() {
    abstract fun hablamosDao(): HablamosDao

    companion object {
        @Volatile
        private var INSTANCE: HablamosDatabase? = null

        fun getInstance(context: Context): HablamosDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    HablamosDatabase::class.java,
                    "facil_espanol_academy27.db"
                )
                    .fallbackToDestructiveMigration()
                    .build()
                INSTANCE = instance
                instance
            }
        }
    }
}
