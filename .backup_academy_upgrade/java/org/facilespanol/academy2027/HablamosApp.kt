package org.facilespanol.academy2027

import android.app.Application
import org.facilespanol.academy2027.data.LearningRepository
import org.facilespanol.academy2027.database.HablamosDatabase

class HablamosApp : Application() {
    val database: HablamosDatabase by lazy {
        HablamosDatabase.getInstance(this)
    }

    val repository: LearningRepository by lazy {
        LearningRepository(database.hablamosDao())
    }
}
