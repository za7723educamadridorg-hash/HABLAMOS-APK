package app.hablamosfacil.espanol

import android.app.Application
import app.hablamosfacil.espanol.data.LearningRepository
import app.hablamosfacil.espanol.database.HablamosDatabase

class HablamosApp : Application() {
    val database: HablamosDatabase by lazy {
        HablamosDatabase.getInstance(this)
    }

    val repository: LearningRepository by lazy {
        LearningRepository(database.hablamosDao())
    }
}
