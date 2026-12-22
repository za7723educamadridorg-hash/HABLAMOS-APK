package com.hablamos.learnspanish

import android.app.Application
import com.hablamos.learnspanish.data.LearningRepository
import com.hablamos.learnspanish.database.HablamosDatabase

class HablamosApp : Application() {
    val database: HablamosDatabase by lazy {
        HablamosDatabase.getInstance(this)
    }

    val repository: LearningRepository by lazy {
        LearningRepository(database.hablamosDao())
    }
}
