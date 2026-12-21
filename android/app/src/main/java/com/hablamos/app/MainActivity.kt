package com.hablamos.app

import android.os.Bundle
import android.view.WindowManager
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.BarChart
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.hablamos.app.ui.screens.HomeScreen
import com.hablamos.app.ui.screens.LessonDetailScreen
import com.hablamos.app.ui.screens.LessonsScreen
import com.hablamos.app.ui.screens.ProgressScreen
import com.hablamos.app.ui.screens.QuizScreen
import com.hablamos.app.ui.screens.VocabularyScreen
import com.hablamos.app.ui.theme.HablamosTheme
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalEmeraldDeep
import com.hablamos.app.ui.theme.RoyalGold
import com.hablamos.app.ui.theme.RoyalIvory
import com.hablamos.app.viewmodel.HablamosViewModel

private sealed class NavRoute(
    val route: String,
    val label: String,
    val icon: ImageVector? = null
) {
    data object Home : NavRoute("home", "الرئيسية", Icons.Rounded.Home)
    data object Lessons : NavRoute("lessons", "الدروس", Icons.Rounded.MenuBook)
    data object Vocabulary : NavRoute("vocabulary", "المفردات", Icons.Rounded.Translate)
    data object Progress : NavRoute("progress", "التقدم", Icons.Rounded.BarChart)
    data object LessonDetail : NavRoute("lesson_detail/{lessonId}", "تفاصيل الدرس") {
        fun create(lessonId: String) = "lesson_detail/$lessonId"
    }
    data object Quiz : NavRoute("quiz/{lessonId}", "الاختبار") {
        fun create(lessonId: String) = "quiz/$lessonId"
    }

    companion object {
        val bottomItems = listOf(Home, Lessons, Vocabulary, Progress)
    }
}

class MainActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Always allow screenshots and screen recording for learners and social sharing
        window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)

        setContent {
            HablamosTheme {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                    HablamosNativeApp()
                }
            }
        }
    }

    override fun onResume() {
        super.onResume()
        window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun HablamosNativeApp(viewModel: HablamosViewModel = viewModel()) {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = backStackEntry?.destination?.route

    val isSeeding by viewModel.isSeeding.collectAsStateWithLifecycle()
    val allLessons by viewModel.allLessons.collectAsStateWithLifecycle()
    val filteredLessons by viewModel.filteredLessons.collectAsStateWithLifecycle()
    val selectedLevel by viewModel.selectedLevel.collectAsStateWithLifecycle()
    val searchQuery by viewModel.searchQuery.collectAsStateWithLifecycle()
    val showBookmarkedOnly by viewModel.showBookmarkedOnly.collectAsStateWithLifecycle()
    val filteredVocab by viewModel.filteredVocabulary.collectAsStateWithLifecycle()
    val vocabLevel by viewModel.vocabLevel.collectAsStateWithLifecycle()
    val vocabSearch by viewModel.vocabSearch.collectAsStateWithLifecycle()
    val progress by viewModel.progress.collectAsStateWithLifecycle()
    val detailState by viewModel.detailState.collectAsStateWithLifecycle()
    val quizState by viewModel.quizState.collectAsStateWithLifecycle()

    val isTopLevel = currentRoute in NavRoute.bottomItems.map { it.route }
    val topBarTitle = when {
        currentRoute == NavRoute.Home.route -> "Hablamos Español 2027"
        currentRoute == NavRoute.Lessons.route -> "القواعد الإسبانية (140)"
        currentRoute == NavRoute.Vocabulary.route -> "المفردات الأساسية"
        currentRoute == NavRoute.Progress.route -> "تقدمك التعليمي"
        currentRoute?.startsWith("lesson_detail/") == true -> detailState.lesson?.level?.let { "قاعدة — $it" } ?: "تفاصيل الدرس"
        currentRoute?.startsWith("quiz/") == true -> "تمارين القاعدة"
        else -> "Hablamos Español 2027"
    }

    Scaffold(
        containerColor = RoyalIvory,
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = topBarTitle,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                },
                navigationIcon = {
                    if (!isTopLevel) {
                        IconButton(onClick = { navController.popBackStack() }) {
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                                contentDescription = "رجوع",
                                tint = RoyalGold
                            )
                        }
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = RoyalEmeraldDeep,
                    titleContentColor = Color.White
                )
            )
        },
        bottomBar = {
            if (isTopLevel) {
                NavigationBar(
                    containerColor = RoyalEmeraldDeep,
                    contentColor = Color.White
                ) {
                    NavRoute.bottomItems.forEach { item ->
                        val selected = currentRoute == item.route
                        NavigationBarItem(
                            selected = selected,
                            onClick = {
                                navController.navigate(item.route) {
                                    popUpTo(navController.graph.findStartDestination().id) {
                                        saveState = true
                                    }
                                    launchSingleTop = true
                                    restoreState = true
                                }
                            },
                            icon = {
                                item.icon?.let { Icon(it, contentDescription = item.label) }
                            },
                            label = { Text(item.label) },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = RoyalEmeraldDeep,
                                selectedTextColor = RoyalGold,
                                indicatorColor = RoyalGold,
                                unselectedIconColor = Color.White.copy(alpha = 0.72f),
                                unselectedTextColor = Color.White.copy(alpha = 0.72f)
                            )
                        )
                    }
                }
            }
        }
    ) { innerPadding ->
        if (isSeeding) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(innerPadding),
                contentAlignment = Alignment.Center
            ) {
                CircularProgressIndicator(color = RoyalEmerald)
            }
            return@Scaffold
        }

        NavHost(
            navController = navController,
            startDestination = NavRoute.Home.route,
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            composable(NavRoute.Home.route) {
                val nextLesson = allLessons.firstOrNull { !it.isCompleted } ?: allLessons.firstOrNull()
                HomeScreen(
                    progress = progress,
                    nextLesson = nextLesson,
                    onOpenLesson = { lessonId ->
                        navController.navigate(NavRoute.LessonDetail.create(lessonId))
                    },
                    onSelectLevel = { level ->
                        viewModel.setLevelFilter(level)
                        navController.navigate(NavRoute.Lessons.route) {
                            popUpTo(navController.graph.findStartDestination().id) {
                                saveState = true
                            }
                            launchSingleTop = true
                            restoreState = true
                        }
                    },
                    onOpenLessonsTab = {
                        navController.navigate(NavRoute.Lessons.route) {
                            popUpTo(navController.graph.findStartDestination().id) {
                                saveState = true
                            }
                            launchSingleTop = true
                            restoreState = true
                        }
                    },
                    onOpenVocabTab = {
                        navController.navigate(NavRoute.Vocabulary.route) {
                            popUpTo(navController.graph.findStartDestination().id) {
                                saveState = true
                            }
                            launchSingleTop = true
                            restoreState = true
                        }
                    }
                )
            }

            composable(NavRoute.Lessons.route) {
                LessonsScreen(
                    lessons = filteredLessons,
                    selectedLevel = selectedLevel,
                    searchQuery = searchQuery,
                    showBookmarkedOnly = showBookmarkedOnly,
                    onLevelSelected = viewModel::setLevelFilter,
                    onSearchChanged = viewModel::setSearchQuery,
                    onToggleBookmarkedFilter = viewModel::toggleBookmarkedOnly,
                    onToggleBookmark = viewModel::toggleBookmark,
                    onOpenLesson = { lessonId ->
                        navController.navigate(NavRoute.LessonDetail.create(lessonId))
                    }
                )
            }

            composable(NavRoute.Vocabulary.route) {
                VocabularyScreen(
                    words = filteredVocab,
                    selectedLevel = vocabLevel,
                    searchQuery = vocabSearch,
                    onLevelSelected = viewModel::setVocabLevel,
                    onSearchChanged = viewModel::setVocabSearch,
                    onSpeakSpanish = viewModel::speakSpanish,
                    onToggleMastered = viewModel::toggleWordMastered
                )
            }

            composable(NavRoute.Progress.route) {
                ProgressScreen(
                    progress = progress,
                    onResetProgress = viewModel::resetAllProgress
                )
            }

            composable(
                route = NavRoute.LessonDetail.route,
                arguments = listOf(navArgument("lessonId") { type = NavType.StringType })
            ) { entry ->
                val lessonId = entry.arguments?.getString("lessonId").orEmpty()
                LaunchedEffect(lessonId) {
                    viewModel.loadLessonDetail(lessonId)
                }
                LessonDetailScreen(
                    state = detailState,
                    onSpeakSpanish = viewModel::speakSpanish,
                    onToggleBookmark = viewModel::toggleBookmark,
                    onToggleCompleted = viewModel::toggleLessonCompleted,
                    onStartQuiz = { id ->
                        navController.navigate(NavRoute.Quiz.create(id))
                    }
                )
            }

            composable(
                route = NavRoute.Quiz.route,
                arguments = listOf(navArgument("lessonId") { type = NavType.StringType })
            ) { entry ->
                val lessonId = entry.arguments?.getString("lessonId").orEmpty()
                LaunchedEffect(lessonId) {
                    viewModel.startQuiz(lessonId)
                }
                QuizScreen(
                    state = quizState,
                    onSelectOption = viewModel::selectQuizOption,
                    onCheckAnswer = viewModel::checkQuizAnswer,
                    onNextQuestion = viewModel::nextQuizQuestion,
                    onRetryQuiz = { viewModel.startQuiz(lessonId) },
                    onFinish = { navController.popBackStack() }
                )
            }
        }
    }
}
