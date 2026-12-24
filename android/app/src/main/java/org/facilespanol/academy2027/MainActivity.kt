package org.facilespanol.academy2027

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.MoreVert
import androidx.compose.material.icons.rounded.School
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import org.facilespanol.academy2027.data.BuildingType
import org.facilespanol.academy2027.ui.screens.AcademicRoadmapScreen
import org.facilespanol.academy2027.ui.screens.AcademyLessonsScreen
import org.facilespanol.academy2027.ui.screens.AcademyMapScreen
import org.facilespanol.academy2027.ui.screens.DiffDictionaryScreen
import org.facilespanol.academy2027.ui.screens.HomeScreen
import org.facilespanol.academy2027.ui.screens.LibraryLessonDetailScreen
import org.facilespanol.academy2027.ui.screens.LibraryScreen
import org.facilespanol.academy2027.ui.screens.MoreScreen
import org.facilespanol.academy2027.ui.screens.OnboardingScreen
import org.facilespanol.academy2027.ui.screens.PlacementTestScreen
import org.facilespanol.academy2027.ui.screens.PreservedPacksBrowserScreen
import org.facilespanol.academy2027.ui.screens.ProfileScreen
import org.facilespanol.academy2027.ui.screens.QuizScreen
import org.facilespanol.academy2027.ui.screens.ReadingStoriesListScreen
import org.facilespanol.academy2027.ui.screens.RealLifeLabScreen
import org.facilespanol.academy2027.ui.screens.StoryDetailScreen
import org.facilespanol.academy2027.ui.screens.TrainerScreen
import org.facilespanol.academy2027.ui.screens.WritingWorkshopScreen
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.HablamosRoyalTheme
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.stringsFor
import org.facilespanol.academy2027.viewmodel.HablamosViewModel

private data class NavTab(
    val route: String,
    val label: String,
    val icon: ImageVector
)

class MainActivity : ComponentActivity() {
    private val viewModel: HablamosViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)

        setContent {
            HablamosRoyalTheme {
                HablamosRootApp(viewModel = viewModel)
            }
        }
    }

    override fun onResume() {
        super.onResume()
        window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
    }
}

@Composable
private fun HablamosRootApp(viewModel: HablamosViewModel) {
    val isReady by viewModel.isReady.collectAsState()
    val onboardingCompleted by viewModel.onboardingCompleted.collectAsState()
    val userName by viewModel.userName.collectAsState()
    val userLevel by viewModel.userLevel.collectAsState()
    val appLanguage by viewModel.appLanguage.collectAsState()
    val notificationsEnabled by viewModel.notificationsEnabled.collectAsState()
    val profilePhotoPath by viewModel.profilePhotoPath.collectAsState()
    val completedLessonIds by viewModel.completedLibraryLessonIds.collectAsState()
    val completedCefrLessons by viewModel.completedCefrLessons.collectAsState()
    val completedLabIds by viewModel.completedLabIds.collectAsState()
    val completedDiffIds by viewModel.completedDiffIds.collectAsState()
    val completedWritingIds by viewModel.completedWritingIds.collectAsState()
    val passedGateExams by viewModel.passedGateExams.collectAsState()
    val completedStations by viewModel.completedStations.collectAsState()
    val mascotStageCode by viewModel.mascotStageCode.collectAsState()
    val mascotStationIndex by viewModel.mascotStationIndex.collectAsState()
    val placementRecommendedLevel by viewModel.placementRecommendedLevel.collectAsState()
    val placementScore by viewModel.placementScore.collectAsState()
    val pendingGateUnlockStage by viewModel.pendingGateUnlockStage.collectAsState()
    val wordOfDay by viewModel.wordOfDay.collectAsState()
    val progress by viewModel.progress.collectAsState()
    val activeQuizSession by viewModel.activeQuizSession.collectAsState()
    val trainerMessages by viewModel.trainerMessages.collectAsState()
    val isOnline by viewModel.isOnline.collectAsState()
    val availableUpdate by viewModel.availableUpdate.collectAsState()

    val strings: AppStrings = remember(appLanguage) { stringsFor(appLanguage) }
    val layoutDirection = if (strings.isRtl) LayoutDirection.Rtl else LayoutDirection.Ltr

    CompositionLocalProvider(LocalLayoutDirection provides layoutDirection) {
        if (!isReady || onboardingCompleted == null) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight))),
                contentAlignment = Alignment.Center
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(
                        text = "Hablamos Fácil",
                        style = MaterialTheme.typography.headlineMedium,
                        color = GoldBright,
                        fontWeight = FontWeight.ExtraBold
                    )
                    Spacer(Modifier.height(16.dp))
                    CircularProgressIndicator(color = GoldBright)
                }
            }
            return@CompositionLocalProvider
        }

        // Rule 1: Untouched Onboarding Screen
        if (onboardingCompleted == false) {
            OnboardingScreen(
                initialLanguage = appLanguage,
                onComplete = { name, lang, lvl ->
                    viewModel.completeOnboarding(name, lang, lvl)
                }
            )
            return@CompositionLocalProvider
        }

        val navController = rememberNavController()
        val navBackStackEntry by navController.currentBackStackEntryAsState()
        val currentRoute = navBackStackEntry?.destination?.route ?: "home"
        val context = LocalContext.current

        // FIX 1: Bottom Nav has 4 tabs ONLY (Home / Vocab / Learn / Grammar)
        val bottomTabs = remember(strings) {
            listOf(
                NavTab("home", strings.navHome, Icons.Rounded.Home),
                NavTab("vocabulary", strings.navVocab, Icons.Rounded.MenuBook),
                NavTab("learn", strings.navLearn, Icons.Rounded.AutoStories),
                NavTab("grammar", strings.navGrammar, Icons.Rounded.School)
            )
        }

        LaunchedEffect(Unit) {
            viewModel.checkForAppUpdateOnce()
        }

        fun navigateTop(route: String) {
            navController.navigate(route) {
                popUpTo("home") { saveState = true }
                launchSingleTop = true
                restoreState = true
            }
        }

        val streakDisplay = if (progress.streakDays > 0) progress.streakDays else 1

        Scaffold(
            containerColor = CreamBackground,
            topBar = {
                if (currentRoute != "quiz") {
                    HablamosTopBar(
                        title = strings.topBarTitle,
                        streakLabel = strings.streakDaysLabel,
                        streakCount = streakDisplay,
                        onMoreClick = { navigateTop("more") }
                    )
                }
            },
            bottomBar = {
                if (currentRoute != "quiz") {
                    val activeTab = when {
                        currentRoute.startsWith("library_lesson") ||
                            currentRoute.startsWith("academy_lessons") ||
                            currentRoute.startsWith("story_detail") ||
                            currentRoute == "sentences" ||
                            currentRoute == "stories" ||
                            currentRoute == "packs" -> "learn"
                        currentRoute == "more" ||
                            currentRoute == "trainer" ||
                            currentRoute == "profile" ||
                            currentRoute == "academy_map" ||
                            currentRoute == "roadmap" ||
                            currentRoute == "real_life_lab" ||
                            currentRoute == "writing_studio" ||
                            currentRoute == "diff_dictionary" ||
                            currentRoute == "placement_test" -> ""
                        else -> currentRoute
                    }
                    HablamosBottomNavBar(
                        tabs = bottomTabs,
                        activeRoute = activeTab,
                        onSelectTab = { navigateTop(it) }
                    )
                }
            }
        ) { paddingValues ->
            NavHost(
                navController = navController,
                startDestination = "home",
                modifier = Modifier
                    .fillMaxSize()
                    .padding(paddingValues)
            ) {
                // Home Screen: real progress + direct launch into 3D Academy Map & original studios
                composable("home") {
                    HomeScreen(
                        strings = strings,
                        progress = progress,
                        wordOfDay = wordOfDay,
                        completedCefrCount = completedCefrLessons.size,
                        onActivateWords = { navigateTop("academy_map") },
                        onOpenRoadmap = { navController.navigate("roadmap") },
                        onOpenPlacement = { navController.navigate("placement_test") },
                        onOpenRealLifeLab = { navController.navigate("real_life_lab") },
                        onOpenWriting = { navController.navigate("writing_studio") },
                        onOpenDiffDictionary = { navController.navigate("diff_dictionary") },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) }
                    )
                }

                // 100% Free Open Library: 900 Vocab
                composable("vocabulary") {
                    LibraryScreen(
                        strings = strings,
                        userLevel = userLevel,
                        initialTab = 0,
                        completedLessonIds = completedLessonIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onOpenLesson = { lessonId -> navController.navigate("library_lesson/$lessonId") },
                        onStartSentenceQuiz = { sentence ->
                            viewModel.startSentenceQuiz(sentence)
                            navController.navigate("quiz")
                        },
                        onStartLevelVocabQuiz = { items, label ->
                            viewModel.startLevelVocabQuiz(items, label)
                            navController.navigate("quiz")
                        },
                        onStartSentencesBatchQuiz = { items, label ->
                            viewModel.startSentencesBatchQuiz(items, label)
                            navController.navigate("quiz")
                        }
                    )
                }

                // 100% Free Open Library: 120 Lessons
                composable("learn") {
                    LibraryScreen(
                        strings = strings,
                        userLevel = userLevel,
                        initialTab = 3,
                        completedLessonIds = completedLessonIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onOpenLesson = { lessonId -> navController.navigate("library_lesson/$lessonId") },
                        onStartSentenceQuiz = { sentence ->
                            viewModel.startSentenceQuiz(sentence)
                            navController.navigate("quiz")
                        },
                        onStartLevelVocabQuiz = { items, label ->
                            viewModel.startLevelVocabQuiz(items, label)
                            navController.navigate("quiz")
                        },
                        onStartSentencesBatchQuiz = { items, label ->
                            viewModel.startSentencesBatchQuiz(items, label)
                            navController.navigate("quiz")
                        }
                    )
                }

                // 100% Free Open Library: 1000 Sentences & Exercises
                composable("sentences") {
                    LibraryScreen(
                        strings = strings,
                        userLevel = userLevel,
                        initialTab = 1,
                        completedLessonIds = completedLessonIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onOpenLesson = { lessonId -> navController.navigate("library_lesson/$lessonId") },
                        onStartSentenceQuiz = { sentence ->
                            viewModel.startSentenceQuiz(sentence)
                            navController.navigate("quiz")
                        },
                        onStartLevelVocabQuiz = { items, label ->
                            viewModel.startLevelVocabQuiz(items, label)
                            navController.navigate("quiz")
                        },
                        onStartSentencesBatchQuiz = { items, label ->
                            viewModel.startSentencesBatchQuiz(items, label)
                            navController.navigate("quiz")
                        }
                    )
                }

                // 100% Free Open Library: 2000 Grammar rules
                composable("grammar") {
                    LibraryScreen(
                        strings = strings,
                        userLevel = userLevel,
                        initialTab = 2,
                        completedLessonIds = completedLessonIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onOpenLesson = { lessonId -> navController.navigate("library_lesson/$lessonId") },
                        onStartSentenceQuiz = { sentence ->
                            viewModel.startSentenceQuiz(sentence)
                            navController.navigate("quiz")
                        },
                        onStartLevelVocabQuiz = { items, label ->
                            viewModel.startLevelVocabQuiz(items, label)
                            navController.navigate("quiz")
                        },
                        onStartSentencesBatchQuiz = { items, label ->
                            viewModel.startSentencesBatchQuiz(items, label)
                            navController.navigate("quiz")
                        }
                    )
                }

                // More / Academy Hub
                composable("more") {
                    MoreScreen(
                        strings = strings,
                        userName = userName,
                        userLevel = userLevel,
                        onOpenTrainer = { navController.navigate("trainer") },
                        onOpenProfile = { navController.navigate("profile") },
                        onOpenLessons = { navigateTop("learn") },
                        onOpenSentences = { navController.navigate("sentences") },
                        onOpenAcademyMap = { navController.navigate("academy_map") },
                        onOpenRoadmap = { navController.navigate("roadmap") },
                        onOpenPlacement = { navController.navigate("placement_test") },
                        onOpenAcademyLessons = { navController.navigate("academy_lessons/$userLevel") },
                        onOpenPacks = { navController.navigate("packs") },
                        onOpenStories = { navController.navigate("stories") },
                        onOpenRealLifeLab = { navController.navigate("real_life_lab") },
                        onOpenWriting = { navController.navigate("writing_studio") },
                        onOpenDiffDictionary = { navController.navigate("diff_dictionary") }
                    )
                }

                // 3D-style Interactive Academy Map
                composable("academy_map") {
                    AcademyMapScreen(
                        completedStations = completedStations,
                        passedGateExams = passedGateExams,
                        mascotStageCode = mascotStageCode,
                        mascotStationIndex = mascotStationIndex,
                        pendingGateUnlockStage = pendingGateUnlockStage,
                        onClearGateAnimation = { viewModel.clearPendingGateAnimation() },
                        onOpenBuilding = { stageCode, station ->
                            if (station.building == BuildingType.EXAM_CENTER) {
                                viewModel.startGateExam(stageCode)
                                navController.navigate("quiz")
                            } else {
                                viewModel.markStationVisited(stageCode, station.indexInStage)
                                when (station.building) {
                                    BuildingType.SPANISH_ACADEMY -> navController.navigate("academy_lessons/$stageCode")
                                    BuildingType.GRAMMAR_TOWER -> navigateTop("grammar")
                                    BuildingType.VOCAB_GARDEN -> navigateTop("vocabulary")
                                    BuildingType.READING_LIBRARY -> navController.navigate("stories")
                                    BuildingType.WRITING_WORKSHOP -> navController.navigate("writing_studio")
                                    BuildingType.REAL_LIFE_LAB -> navController.navigate("real_life_lab")
                                    BuildingType.CHALLENGE_ARENA -> navController.navigate("diff_dictionary")
                                    BuildingType.EXAM_CENTER -> Unit
                                }
                            }
                        },
                        onOpenRoadmap = { navController.navigate("roadmap") },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Transparent Academic Roadmap
                composable("roadmap") {
                    AcademicRoadmapScreen(
                        progress = progress,
                        passedGateExams = passedGateExams,
                        completedStations = completedStations,
                        onOpenMap = { navController.navigate("academy_map") },
                        onOpenPlacement = { navController.navigate("placement_test") },
                        onOpenAcademyLessons = { level -> navController.navigate("academy_lessons/$level") },
                        onOpenRealLifeLab = { navController.navigate("real_life_lab") },
                        onOpenWriting = { navController.navigate("writing_studio") },
                        onOpenDiffDictionary = { navController.navigate("diff_dictionary") },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Original CEFR Academy Lessons (A1–C2+)
                composable(
                    route = "academy_lessons/{level}",
                    arguments = listOf(navArgument("level") { type = NavType.StringType })
                ) { backStack ->
                    val lvl = backStack.arguments?.getString("level") ?: userLevel
                    AcademyLessonsScreen(
                        initialLevel = lvl,
                        completedLessonIds = completedCefrLessons,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartLessonQuiz = { lesson ->
                            viewModel.startCefrLessonQuiz(lesson)
                            navController.navigate("quiz")
                        },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Laboratorio de la Vida Real
                composable("real_life_lab") {
                    RealLifeLabScreen(
                        completedLabIds = completedLabIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartScenarioQuiz = { scenario ->
                            viewModel.startRealLifeScenarioQuiz(scenario)
                            navController.navigate("quiz")
                        },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Taller de Escritura
                composable("writing_studio") {
                    WritingWorkshopScreen(
                        completedWritingIds = completedWritingIds,
                        onMarkCompleted = { promptId, level ->
                            viewModel.markWritingCompleted(promptId, level)
                        },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Diccionario de Diferencias
                composable("diff_dictionary") {
                    DiffDictionaryScreen(
                        completedDiffIds = completedDiffIds,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartDiffQuiz = { diff ->
                            viewModel.startDiffComparisonQuiz(diff)
                            navController.navigate("quiz")
                        },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Real CEFR Placement Test
                composable("placement_test") {
                    PlacementTestScreen(
                        previousLevel = placementRecommendedLevel,
                        previousScore = placementScore,
                        onSaveResult = { recLevel, percent, weak ->
                            viewModel.savePlacementResult(recLevel, percent, weak)
                        },
                        onOpenAcademyMap = { navController.navigate("academy_map") },
                        onBack = { navController.popBackStack() }
                    )
                }

                // Preserved Reading Library (9 Stories A1–C2)
                composable("stories") {
                    val stories = remember { viewModel.getStoriesSnapshot() }
                    ReadingStoriesListScreen(
                        stories = stories,
                        onOpenStory = { story -> navController.navigate("story_detail/${story.id}") },
                        onBack = { navController.popBackStack() }
                    )
                }

                composable(
                    route = "story_detail/{storyId}",
                    arguments = listOf(navArgument("storyId") { type = NavType.StringType })
                ) { backStack ->
                    val storyId = backStack.arguments?.getString("storyId") ?: ""
                    val story = remember(storyId) {
                        viewModel.getStoriesSnapshot().firstOrNull { it.id == storyId }
                    }
                    StoryDetailScreen(
                        story = story,
                        onBack = { navController.popBackStack() },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onMarkRead = { id -> viewModel.markStoryRead(id) },
                        onSaveVocab = { es, ar, lvl -> viewModel.saveVocabWordFromStory(es, ar, lvl) },
                        onStartQuiz = { st ->
                            viewModel.startStoryQuiz(st)
                            navController.navigate("quiz")
                        }
                    )
                }

                // Preserved 7 Learning Packs (140 Lessons)
                composable("packs") {
                    val packs = remember { viewModel.getPacksSnapshot() }
                    PreservedPacksBrowserScreen(
                        packs = packs,
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartPackLessonQuiz = { lesson ->
                            viewModel.startPackLessonQuiz(lesson)
                            navController.navigate("quiz")
                        },
                        onBack = { navController.popBackStack() }
                    )
                }

                composable(
                    route = "library_lesson/{lessonId}",
                    arguments = listOf(navArgument("lessonId") { type = NavType.StringType })
                ) { backStack ->
                    val lessonId = backStack.arguments?.getString("lessonId") ?: ""
                    LibraryLessonDetailScreen(
                        lessonId = lessonId,
                        strings = strings,
                        isCompleted = lessonId in completedLessonIds,
                        onBack = { navController.popBackStack() },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartQuiz = { lesson ->
                            viewModel.startLibraryLessonQuiz(lesson)
                            navController.navigate("quiz")
                        }
                    )
                }

                composable("profile") {
                    ProfileScreen(
                        strings = strings,
                        userName = userName,
                        appLanguage = appLanguage,
                        userLevel = userLevel,
                        notificationsEnabled = notificationsEnabled,
                        profilePhotoPath = profilePhotoPath,
                        progress = progress,
                        onUpdateProfile = { name, lang, lvl ->
                            viewModel.updateProfile(name, lang, lvl)
                        },
                        onChangeLanguage = { lang -> viewModel.setAppLanguage(lang) },
                        onToggleNotifications = { enabled -> viewModel.setNotificationsEnabled(enabled) },
                        onPickProfilePhoto = { uri -> viewModel.saveProfilePhoto(uri) },
                        onResetProgress = { viewModel.resetAllProgress() },
                        onBack = { navController.popBackStack() }
                    )
                }

                composable("trainer") {
                    TrainerScreen(
                        strings = strings,
                        userLevel = userLevel,
                        isOnline = isOnline,
                        progress = progress,
                        messages = trainerMessages,
                        onBack = { navController.popBackStack() },
                        onRetryConnection = { viewModel.checkConnectivityNow() },
                        onSendPrompt = { mode, level, loc, text ->
                            viewModel.sendTrainerPrompt(mode, level, loc, text)
                        },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onStartRandomQuiz = {
                            viewModel.startRandomTrainerQuiz()
                            navController.navigate("quiz")
                        },
                        onOpenLibrary = { navigateTop("learn") },
                        onOpenLesson = { lessonId -> navController.navigate("library_lesson/$lessonId") }
                    )
                }

                composable("quiz") {
                    QuizScreen(
                        session = activeQuizSession,
                        onBack = { navController.popBackStack() },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                        onFinishQuiz = { score, total -> viewModel.finishActiveQuiz(score, total) },
                        onReshuffleRetry = { viewModel.reshuffleActiveQuiz() }
                    )
                }
            }
        }

        val update = availableUpdate
        if (update != null) {
            AlertDialog(
                onDismissRequest = { viewModel.dismissUpdateDialog() },
                containerColor = Color.White,
                title = {
                    Text(
                        text = strings.updateDialogTitle,
                        color = DarkGreen,
                        fontWeight = FontWeight.ExtraBold
                    )
                },
                text = {
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(
                            text = strings.updateVersionFmt(update.latestVersionName),
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        if (update.updateMessage.isNotBlank()) {
                            Text(
                                text = update.updateMessage,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                        Text(
                            text = strings.updatePreservedNote,
                            style = MaterialTheme.typography.bodySmall,
                            color = TextSecondary
                        )
                    }
                },
                confirmButton = {
                    TextButton(
                        onClick = {
                            viewModel.dismissUpdateDialog()
                            try {
                                val browserIntent = Intent(Intent.ACTION_VIEW, Uri.parse(update.apkUrl))
                                context.startActivity(browserIntent)
                            } catch (_: Exception) {
                            }
                        }
                    ) {
                        Text(strings.updateNowBtn, color = DarkGreen, fontWeight = FontWeight.Bold)
                    }
                },
                dismissButton = {
                    TextButton(onClick = { viewModel.dismissUpdateDialog() }) {
                        Text(strings.updateLaterBtn, color = TextSecondary)
                    }
                }
            )
        }
    }
}

/**
 * FIX 2 Top Bar: Small, clean, quiet, height EXACTLY 56dp on ALL screens.
 *  - LEFT: small flame icon + number + streak label
 *  - RIGHT: circular 32dp app icon + "HABLAMOS" + small 24dp white 3-dots icon (opens More)
 * Pure horizontal Row with zero overlap on 360dp width.
 */
@Composable
private fun HablamosTopBar(
    title: String,
    streakLabel: String,
    streakCount: Int,
    onMoreClick: () -> Unit
) {
    Surface(
        color = DarkGreen,
        shadowElevation = 2.dp,
        modifier = Modifier
            .fillMaxWidth()
            .height(56.dp)
    ) {
        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Brush.horizontalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                    .padding(horizontal = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                // LEFT: small streak + number + flame
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = Color.White.copy(alpha = 0.14f),
                    border = BorderStroke(1.dp, GoldBright.copy(alpha = 0.55f))
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.LocalFireDepartment,
                            contentDescription = null,
                            tint = GoldBright,
                            modifier = Modifier.size(16.dp)
                        )
                        Text(
                            text = "$streakCount",
                            color = GoldBright,
                            fontWeight = FontWeight.Bold,
                            fontSize = 12.sp
                        )
                        Text(
                            text = streakLabel,
                            color = Color.White,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Medium,
                            maxLines = 1
                        )
                    }
                }

                // RIGHT: small 28x28 rounded square photorealistic app icon + "Hablamos Fácil" + 24dp white 3-dots
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    Image(
                        painter = painterResource(id = R.drawable.hablamos_facil_icon),
                        contentDescription = title,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(28.dp)
                            .clip(RoundedCornerShape(6.dp))
                    )
                    Text(
                        text = title,
                        color = Color.White,
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp,
                        letterSpacing = 0.sp,
                        maxLines = 1,
                        softWrap = false
                    )
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(CircleShape)
                            .clickable(onClick = onMoreClick),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.MoreVert,
                            contentDescription = "More",
                            tint = Color.White,
                            modifier = Modifier.size(24.dp)
                        )
                    }
                }
            }
        }
    }
}

/**
 * FIX 1 Bottom Navigation Bar:
 * EXACTLY 4 tabs: الرئيسية / المفردات / التعلم / القواعد
 * Pure Column inside each tab so icons and labels never overlap on 360dp.
 */
@Composable
private fun HablamosBottomNavBar(
    tabs: List<NavTab>,
    activeRoute: String,
    onSelectTab: (String) -> Unit
) {
    Surface(
        color = DarkGreen,
        shadowElevation = 6.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 6.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically
        ) {
            tabs.forEach { tab ->
                val isSelected = activeRoute == tab.route
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(4.dp),
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(14.dp))
                        .background(if (isSelected) GoldPrimary else Color.Transparent)
                        .clickable { onSelectTab(tab.route) }
                        .padding(horizontal = 4.dp, vertical = 7.dp)
                ) {
                    Icon(
                        imageVector = tab.icon,
                        contentDescription = tab.label,
                        tint = if (isSelected) DarkGreen else Color.White.copy(alpha = 0.85f),
                        modifier = Modifier.size(22.dp)
                    )
                    Text(
                        text = tab.label,
                        color = if (isSelected) DarkGreen else Color.White.copy(alpha = 0.9f),
                        fontSize = 11.sp,
                        fontWeight = if (isSelected) FontWeight.ExtraBold else FontWeight.Medium,
                        textAlign = TextAlign.Center,
                        maxLines = 1
                    )
                }
            }
        }
    }
}
