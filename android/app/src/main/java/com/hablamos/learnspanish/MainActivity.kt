package com.hablamos.learnspanish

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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CollectionsBookmark
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.Person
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
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.hablamos.learnspanish.data.AnnouncementsConfig
import com.hablamos.learnspanish.ui.screens.HomeScreen
import com.hablamos.learnspanish.ui.screens.LibraryLessonDetailScreen
import com.hablamos.learnspanish.ui.screens.LibraryScreen
import com.hablamos.learnspanish.ui.screens.OnboardingScreen
import com.hablamos.learnspanish.ui.screens.PackagesStoreScreen
import com.hablamos.learnspanish.ui.screens.ProfileScreen
import com.hablamos.learnspanish.ui.screens.QuizScreen
import com.hablamos.learnspanish.ui.screens.TrainerScreen
import com.hablamos.learnspanish.ui.theme.AppStrings
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.DarkGreenLight
import com.hablamos.learnspanish.ui.theme.DarkGreenMid
import com.hablamos.learnspanish.ui.theme.GoldBright
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.HablamosRoyalTheme
import com.hablamos.learnspanish.ui.theme.TextSecondary
import com.hablamos.learnspanish.ui.theme.stringsFor
import com.hablamos.learnspanish.viewmodel.HablamosViewModel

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
    val readAnnouncementIds by viewModel.readAnnouncementIds.collectAsState()
    val completedLessonIds by viewModel.completedLibraryLessonIds.collectAsState()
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
                    Image(
                        painter = painterResource(id = R.drawable.academy_emblem),
                        contentDescription = "Hablamos Español 2027",
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .size(88.dp)
                            .clip(CircleShape)
                            .border(2.5.dp, GoldBright, CircleShape)
                    )
                    Spacer(Modifier.height(16.dp))
                    Text(
                        text = "Hablamos Español 2027",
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

        if (onboardingCompleted == false) {
            OnboardingScreen(
                initialLanguage = appLanguage,
                onComplete = { name, lang, lvl ->
                    viewModel.completeOnboarding(name, lang, lvl)
                }
            )
            return@CompositionLocalProvider
        }

        val announcements = AnnouncementsConfig.announcementsList
        val hasUnreadAnnouncements = announcements.any { it.id !in readAnnouncementIds }

        val navController = rememberNavController()
        val navBackStackEntry by navController.currentBackStackEntryAsState()
        val currentRoute = navBackStackEntry?.destination?.route ?: "home"
        val context = LocalContext.current

        val bottomTabs = remember(strings) {
            listOf(
                NavTab("home", strings.navHome, Icons.Rounded.Home),
                NavTab("library", strings.navLibrary, Icons.Rounded.LocalLibrary),
                NavTab("packages", strings.navPackages, Icons.Rounded.CollectionsBookmark)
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

        Scaffold(
            containerColor = CreamBackground,
            topBar = {
                if (currentRoute != "quiz") {
                    HablamosTopBar(
                        userName = userName,
                        studentFallback = strings.studentFallback,
                        onProfileClick = { navigateTop("profile") },
                        onLogoClick = { navigateTop("home") }
                    )
                }
            },
            bottomBar = {
                if (currentRoute != "quiz") {
                    val activeTab = when {
                        currentRoute.startsWith("library_lesson") -> "library"
                        currentRoute == "home" || currentRoute == "library" || currentRoute == "packages" -> currentRoute
                        else -> ""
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
                composable("home") {
                    HomeScreen(
                        strings = strings,
                        userName = userName,
                        userLevel = userLevel,
                        progress = progress,
                        wordOfDay = wordOfDay,
                        announcements = announcements,
                        hasUnreadAnnouncements = hasUnreadAnnouncements,
                        appLanguage = appLanguage,
                        onMarkAnnouncementsRead = { viewModel.markAllAnnouncementsRead() },
                        onOpenTrainer = { navController.navigate("trainer") },
                        onContinueLearning = { navigateTop("library") },
                        onOpenPackages = { navigateTop("packages") },
                        onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) }
                    )
                }

                composable("library") {
                    LibraryScreen(
                        strings = strings,
                        userLevel = userLevel,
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

                composable("packages") {
                    PackagesStoreScreen(
                        strings = strings,
                        onStartFree = { navigateTop("library") }
                    )
                }

                composable("profile") {
                    ProfileScreen(
                        strings = strings,
                        userName = userName,
                        appLanguage = appLanguage,
                        userLevel = userLevel,
                        notificationsEnabled = notificationsEnabled,
                        progress = progress,
                        onUpdateProfile = { name, lang, lvl ->
                            viewModel.updateProfile(name, lang, lvl)
                        },
                        onChangeLanguage = { lang -> viewModel.setAppLanguage(lang) },
                        onToggleNotifications = { enabled -> viewModel.setNotificationsEnabled(enabled) },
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
                        onOpenLibrary = { navigateTop("library") },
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

@Composable
private fun HablamosTopBar(
    userName: String,
    studentFallback: String,
    onProfileClick: () -> Unit,
    onLogoClick: () -> Unit
) {
    val cleanName = userName.trim()
    val displayLabel = if (cleanName.isNotBlank()) cleanName.substringBefore(" ") else studentFallback
    val initialChar = cleanName.firstOrNull()?.uppercase()

    Surface(
        color = Color.Transparent,
        shadowElevation = 6.dp,
        shape = RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)),
                    shape = RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp)
                )
                .padding(horizontal = 16.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .weight(1f)
                    .clickable(onClick = onLogoClick)
            ) {
                Image(
                    painter = painterResource(id = R.drawable.academy_emblem),
                    contentDescription = "Hablamos Español 2027",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(38.dp)
                        .clip(CircleShape)
                        .border(1.5.dp, GoldBright, CircleShape)
                )
                Spacer(Modifier.width(10.dp))
                Text(
                    text = "Hablamos Español 2027",
                    style = MaterialTheme.typography.titleMedium,
                    color = Color.White,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 15.sp,
                    maxLines = 2
                )
            }

            Spacer(Modifier.width(10.dp))

            // Clean gold-bordered Avatar pill -> ProfileScreen (NO envelope, NO share, NO badge)
            Surface(
                shape = RoundedCornerShape(50),
                color = Color.White.copy(alpha = 0.14f),
                border = BorderStroke(1.5.dp, GoldBright),
                modifier = Modifier.clickable(onClick = onProfileClick)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(26.dp)
                            .background(GoldSoft, CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        if (initialChar != null) {
                            Text(
                                text = initialChar,
                                color = DarkGreen,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 12.sp
                            )
                        } else {
                            Icon(
                                imageVector = Icons.Rounded.Person,
                                contentDescription = null,
                                tint = DarkGreen,
                                modifier = Modifier.size(16.dp)
                            )
                        }
                    }
                    Text(
                        text = displayLabel,
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldBright,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Visible
                    )
                }
            }
        }
    }
}

@Composable
private fun HablamosBottomNavBar(
    tabs: List<NavTab>,
    activeRoute: String,
    onSelectTab: (String) -> Unit
) {
    Surface(
        color = DarkGreen,
        shadowElevation = 10.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 8.dp),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically
        ) {
            tabs.forEach { tab ->
                val isSelected = activeRoute == tab.route
                val shape = RoundedCornerShape(50)
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center,
                    modifier = Modifier
                        .weight(1f)
                        .clip(shape)
                        .background(if (isSelected) GoldPrimary else Color.Transparent)
                        .clickable { onSelectTab(tab.route) }
                        .padding(horizontal = 10.dp, vertical = 10.dp)
                ) {
                    Icon(
                        imageVector = tab.icon,
                        contentDescription = tab.label,
                        tint = if (isSelected) DarkGreen else Color.White.copy(alpha = 0.85f),
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(Modifier.width(6.dp))
                    Text(
                        text = tab.label,
                        style = MaterialTheme.typography.labelLarge,
                        color = if (isSelected) DarkGreen else Color.White.copy(alpha = 0.9f),
                        fontWeight = if (isSelected) FontWeight.ExtraBold else FontWeight.Medium,
                        maxLines = 1,
                        softWrap = false
                    )
                }
            }
        }
    }
}
