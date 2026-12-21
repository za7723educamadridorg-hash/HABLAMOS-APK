package com.hablamos.app

import android.app.Application
import com.hablamos.app.data.LearningRepository
import com.hablamos.app.database.HablamosDatabase

class HablamosApp : Application() {
    val database: HablamosDatabase by lazy {
        HablamosDatabase.getInstance(this)
    }

    val repository: LearningRepository by lazy {
        LearningRepository(database.hablamosDao())
    }
}
