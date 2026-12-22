package com.hablamos.learnspanish

import android.content.Intent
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
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CollectionsBookmark
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.MailOutline
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material.icons.rounded.Share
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
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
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
import com.hablamos.learnspanish.ui.screens.HomeScreen
import com.hablamos.learnspanish.ui.screens.LessonDetailScreen
import com.hablamos.learnspanish.ui.screens.LessonsScreen
import com.hablamos.learnspanish.ui.screens.LetterDetailScreen
import com.hablamos.learnspanish.ui.screens.LettersScreen
import com.hablamos.learnspanish.ui.screens.LibraryScreen
import com.hablamos.learnspanish.ui.screens.MyCenterScreen
import com.hablamos.learnspanish.ui.screens.PackDetailScreen
import com.hablamos.learnspanish.ui.screens.PacksScreen
import com.hablamos.learnspanish.ui.screens.QuizScreen
import com.hablamos.learnspanish.ui.screens.SentencesScreen
import com.hablamos.learnspanish.ui.screens.StoryDetailScreen
import com.hablamos.learnspanish.ui.screens.TrainerScreen
import com.hablamos.learnspanish.ui.screens.VocabularyScreen
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.HablamosRoyalTheme
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.TextSecondary
import com.hablamos.learnspanish.viewmodel.HablamosViewModel

private data class NavTab(
    val route: String,
    val label: String,
    val icon: ImageVector
)

private val bottomTabs = listOf(
    NavTab("home", "الرئيسية", Icons.Rounded.Home),
    NavTab("library", "المكتبة", Icons.Rounded.LocalLibrary),
    NavTab("mycenter", "مركزي", Icons.Rounded.Person),
    NavTab("packs", "الباقات", Icons.Rounded.CollectionsBookmark),
    NavTab("letters", "الرسائل", Icons.Rounded.MailOutline),
    NavTab("vocabulary", "المفردات", Icons.Rounded.MenuBook),
    NavTab("sentences", "الجمل", Icons.Rounded.FormatQuote),
    NavTab("grammar", "القواعد", Icons.Rounded.School),
    NavTab("trainer", "المدرب", Icons.Rounded.AutoAwesome)
)

class MainActivity : ComponentActivity() {
    private val viewModel: HablamosViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Allow screenshots & screen recording
        window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)

        setContent {
            HablamosRoyalTheme {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Rtl) {
                    HablamosRootApp(viewModel = viewModel)
                }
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
    val progress by viewModel.progress.collectAsState()
    val lessons by viewModel.lessons.collectAsState()
    val bookmarkedLessons by viewModel.bookmarkedLessons.collectAsState()
    val vocabWords by viewModel.vocabWords.collectAsState()
    val savedVocab by viewModel.savedVocab.collectAsState()
    val stories by viewModel.stories.collectAsState()
    val letters by viewModel.letters.collectAsState()
    val sentences by viewModel.sentences.collectAsState()
    val packs by viewModel.packs.collectAsState()
    val selectedLessonDetail by viewModel.selectedLessonDetail.collectAsState()
    val activeQuizSession by viewModel.activeQuizSession.collectAsState()
    val trainerMessages by viewModel.trainerMessages.collectAsState()
    val isOnline by viewModel.isOnline.collectAsState()

    val dayIndex = remember { java.util.Calendar.getInstance().get(java.util.Calendar.DAY_OF_YEAR) }
    val featuredLetterToday = if (letters.isEmpty()) null else letters[dayIndex % letters.size]
    val wordOfDayToday = if (vocabWords.isEmpty()) null else vocabWords[dayIndex % vocabWords.size]

    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route ?: "home"
    val context = LocalContext.current

    var showSettingsDialog by remember { mutableStateOf(false) }
    var showInboxDialog by remember { mutableStateOf(false) }

    fun navigateTop(route: String) {
        navController.navigate(route) {
            popUpTo("home") { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
    }

    if (!isReady) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground),
            contentAlignment = Alignment.Center
        ) {
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Image(
                    painter = painterResource(id = R.drawable.academy_emblem),
                    contentDescription = "HABLAMOS 2027",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(84.dp)
                        .clip(CircleShape)
                        .border(2.dp, GoldPrimary, CircleShape)
                )
                Spacer(Modifier.height(16.dp))
                Text(
                    text = "HABLAMOS 2027",
                    style = MaterialTheme.typography.headlineMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold
                )
                Spacer(Modifier.height(8.dp))
                Text("جارٍ تجهيز المحتوى المحلي بالكامل...", color = TextSecondary)
                Spacer(Modifier.height(16.dp))
                CircularProgressIndicator(color = GoldPrimary)
            }
        }
        return
    }

    Scaffold(
        containerColor = CreamBackground,
        topBar = {
            HablamosTopBar(
                userName = progress.userName,
                onSettingsClick = { showSettingsDialog = true },
                onMailClick = { showInboxDialog = true },
                onShareClick = {
                    val shareIntent = Intent(Intent.ACTION_SEND).apply {
                        type = "text/plain"
                        putExtra(
                            Intent.EXTRA_TEXT,
                            "Hablamos Español 2027 — 140 درس قواعد، 7 باقات مجانية، 59 مفردة، 11 جملة، رسائل وقصص إسبانية 100% دون إنترنت!"
                        )
                    }
                    context.startActivity(Intent.createChooser(shareIntent, "مشاركة Hablamos 2027"))
                },
                onProfileClick = { navigateTop("mycenter") },
                onLogoClick = { navigateTop("home") }
            )
        },
        bottomBar = {
            val activeTabRoute = when {
                currentRoute.startsWith("lesson_detail") -> "grammar"
                currentRoute.startsWith("story_detail") -> "library"
                currentRoute.startsWith("letter_detail") -> "letters"
                currentRoute.startsWith("pack_detail") -> "packs"
                currentRoute.startsWith("vocab_saved") -> "vocabulary"
                currentRoute.startsWith("quiz") -> ""
                else -> currentRoute
            }
            if (currentRoute != "quiz") {
                HablamosBottomNavBar(
                    activeRoute = activeTabRoute,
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
                    progress = progress,
                    featuredLetter = featuredLetterToday,
                    wordOfDay = wordOfDayToday,
                    onOpenPacks = { navigateTop("packs") },
                    onOpenLibrary = { navigateTop("library") },
                    onOpenSavedVocab = { navController.navigate("vocab_saved") },
                    onOpenLetters = { navigateTop("letters") },
                    onOpenLetterDetail = { id -> navController.navigate("letter_detail/$id") },
                    onOpenSentences = { navigateTop("sentences") },
                    onOpenGrammar = { navigateTop("grammar") },
                    onOpenVocab = { navigateTop("vocabulary") },
                    onOpenTrainer = { navigateTop("trainer") },
                    onOpenMyCenter = { navigateTop("mycenter") },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) }
                )
            }

            composable("library") {
                LibraryScreen(
                    stories = stories,
                    savedVocabCount = progress.savedVocabCount,
                    onBackHome = { navigateTop("home") },
                    onOpenSavedVocab = { navController.navigate("vocab_saved") },
                    onOpenStory = { id -> navController.navigate("story_detail/$id") }
                )
            }

            composable(
                route = "story_detail/{storyId}",
                arguments = listOf(navArgument("storyId") { type = NavType.StringType })
            ) { backStack ->
                val id = backStack.arguments?.getString("storyId") ?: ""
                val story = stories.firstOrNull { it.id == id }
                StoryDetailScreen(
                    story = story,
                    onBack = { navController.popBackStack() },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onMarkRead = { viewModel.markStoryRead(it) },
                    onSaveVocab = { es, ar, lvl -> viewModel.saveCustomVocab(es, ar, lvl) },
                    onStartQuiz = {
                        viewModel.startStoryQuiz(it)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("mycenter") {
                MyCenterScreen(
                    progress = progress,
                    savedVocab = savedVocab,
                    bookmarkedLessons = bookmarkedLessons,
                    onBackHome = { navigateTop("home") },
                    onUpdateUserName = { viewModel.updateUserName(it) },
                    onAddStudyMinutes = { viewModel.logStudyMinutes(it) },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onOpenLesson = { id -> navController.navigate("lesson_detail/$id") },
                    onRemoveSavedVocab = { id -> viewModel.toggleVocabSaved(id, true) },
                    onResetProgress = { viewModel.resetAllProgress() }
                )
            }

            composable("packs") {
                PacksScreen(
                    packs = packs,
                    onBackHome = { navigateTop("home") },
                    onOpenPack = { id -> navController.navigate("pack_detail/$id") }
                )
            }

            composable(
                route = "pack_detail/{packId}",
                arguments = listOf(navArgument("packId") { type = NavType.StringType })
            ) { backStack ->
                val id = backStack.arguments?.getString("packId") ?: ""
                val pack = packs.firstOrNull { it.id == id }
                PackDetailScreen(
                    pack = pack,
                    onBack = { navController.popBackStack() },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onMarkCompleted = { pId, lId -> viewModel.markPackLessonCompleted(pId, lId) },
                    onStartQuiz = { pId, lesson ->
                        viewModel.startPackLessonQuiz(pId, lesson)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("letters") {
                LettersScreen(
                    letters = letters,
                    onBackHome = { navigateTop("home") },
                    onOpenLetter = { id -> navController.navigate("letter_detail/$id") }
                )
            }

            composable(
                route = "letter_detail/{letterId}",
                arguments = listOf(navArgument("letterId") { type = NavType.StringType })
            ) { backStack ->
                val id = backStack.arguments?.getString("letterId") ?: ""
                val letter = letters.firstOrNull { it.id == id }
                LetterDetailScreen(
                    letter = letter,
                    onBack = { navController.popBackStack() },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onMarkRead = { viewModel.markLetterRead(it) },
                    onStartQuiz = {
                        viewModel.startLetterQuiz(it)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("vocabulary") {
                VocabularyScreen(
                    words = vocabWords,
                    initialSavedOnly = false,
                    onBackHome = { navigateTop("home") },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onToggleSave = { id, cur -> viewModel.toggleVocabSaved(id, cur) },
                    onToggleMastered = { id, cur -> viewModel.toggleVocabMastered(id, cur) },
                    onStartVocabQuiz = { savedOnly ->
                        viewModel.startVocabQuiz(onlySaved = savedOnly)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("vocab_saved") {
                VocabularyScreen(
                    words = vocabWords,
                    initialSavedOnly = true,
                    onBackHome = { navigateTop("home") },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onToggleSave = { id, cur -> viewModel.toggleVocabSaved(id, cur) },
                    onToggleMastered = { id, cur -> viewModel.toggleVocabMastered(id, cur) },
                    onStartVocabQuiz = { savedOnly ->
                        viewModel.startVocabQuiz(onlySaved = savedOnly)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("sentences") {
                SentencesScreen(
                    sentences = sentences,
                    onBackHome = { navigateTop("home") },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onToggleSave = { id, cur -> viewModel.toggleSentenceSaved(id, cur) }
                )
            }

            composable("grammar") {
                LessonsScreen(
                    lessons = lessons,
                    onBackHome = { navigateTop("home") },
                    onOpenLesson = { id -> navController.navigate("lesson_detail/$id") },
                    onToggleBookmark = { id, cur -> viewModel.toggleBookmark(id, cur) }
                )
            }

            composable(
                route = "lesson_detail/{lessonId}",
                arguments = listOf(navArgument("lessonId") { type = NavType.StringType })
            ) { backStack ->
                val lessonId = backStack.arguments?.getString("lessonId") ?: ""
                LaunchedEffect(lessonId) {
                    viewModel.loadLessonDetail(lessonId)
                }
                LessonDetailScreen(
                    detail = selectedLessonDetail,
                    onBack = { navController.popBackStack() },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onToggleBookmark = { id, cur -> viewModel.toggleBookmark(id, cur) },
                    onStartQuiz = { id ->
                        viewModel.startGrammarQuiz(id)
                        navController.navigate("quiz")
                    }
                )
            }

            composable("trainer") {
                TrainerScreen(
                    isOnline = isOnline,
                    progress = progress,
                    messages = trainerMessages,
                    onRetryConnection = { viewModel.checkConnectivityNow() },
                    onSendPrompt = { mode, level, loc, text ->
                        viewModel.sendTrainerPrompt(mode, level, loc, text)
                    },
                    onSpeak = { text, speed -> viewModel.speakSpanish(text, speed) },
                    onStartRandomQuiz = {
                        viewModel.startRandomTrainerQuiz()
                        navController.navigate("quiz")
                    },
                    onStartVocabQuiz = { savedOnly ->
                        viewModel.startVocabQuiz(onlySaved = savedOnly)
                        navController.navigate("quiz")
                    },
                    onOpenSavedVocab = { navController.navigate("vocab_saved") },
                    onOpenMyCenter = { navigateTop("mycenter") },
                    onOpenGrammar = { navigateTop("grammar") },
                    onOpenVocab = { navigateTop("vocabulary") },
                    onOpenSentences = { navigateTop("sentences") }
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

    if (showInboxDialog) {
        val dynamicMsgs = buildList {
            if (featuredLetterToday != null) {
                add(
                    Triple(
                        "رسالة اليوم (${featuredLetterToday.level})",
                        "${featuredLetterToday.senderName} · ${featuredLetterToday.city}",
                        featuredLetterToday.titleAr
                    )
                )
            }
            add(
                Triple(
                    "ملخص تقدمك الحالي",
                    "إحصاءاتك المحلية",
                    "لديك ${progress.totalXp} XP، و${progress.completedLessons}/${progress.totalLessons} درس قواعد مكتمل، و${progress.savedVocabCount} مفردة محفوظة."
                )
            )
        }
        AlertDialog(
            onDismissRequest = { showInboxDialog = false },
            title = { Text("البريد · رسائل اليوم", color = DarkGreen, fontWeight = FontWeight.Bold) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    dynamicMsgs.forEach { (title, sub, body) ->
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = CreamBackground,
                            border = BorderStroke(1.dp, CreamBorder),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(10.dp)) {
                                Text(title, fontWeight = FontWeight.Bold, color = DarkGreen)
                                Text(sub, style = MaterialTheme.typography.labelMedium, color = GoldDark)
                                Spacer(Modifier.height(4.dp))
                                Text(body, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = {
                    showInboxDialog = false
                    navigateTop("letters")
                }) { Text("فتح قسم الرسائل", color = DarkGreen, fontWeight = FontWeight.Bold) }
            },
            dismissButton = {
                TextButton(onClick = { showInboxDialog = false }) { Text("إغلاق") }
            }
        )
    }

    if (showSettingsDialog) {
        AlertDialog(
            onDismissRequest = { showSettingsDialog = false },
            title = { Text("الإعدادات المحلية", color = DarkGreen, fontWeight = FontWeight.Bold) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        "التطبيق يعمل 100% دون اتصال بالإنترنت وبقاعدة بيانات Room محلية.",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text("الهدف اليومي الحالي: ${progress.dailyGoalMinutes} دقيقة", fontWeight = FontWeight.Bold, color = DarkGreen)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf(10, 15, 20, 30).forEach { mins ->
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = if (progress.dailyGoalMinutes == mins) GoldPrimary else CreamBackground,
                                border = BorderStroke(1.dp, CreamBorder),
                                modifier = Modifier.clickable { viewModel.setDailyGoalMinutes(mins) }
                            ) {
                                Text(
                                    text = "$mins د",
                                    color = DarkGreen,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                                )
                            }
                        }
                    }
                    Spacer(Modifier.height(4.dp))
                    TextButton(
                        onClick = {
                            viewModel.resetAllProgress()
                            showSettingsDialog = false
                        }
                    ) {
                        Text("إعادة ضبط التقدم", color = RubyRed, fontWeight = FontWeight.Bold)
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showSettingsDialog = false }) { Text("حسناً", color = DarkGreen, fontWeight = FontWeight.Bold) }
            }
        )
    }
}

@Composable
private fun HablamosTopBar(
    userName: String,
    onSettingsClick: () -> Unit,
    onMailClick: () -> Unit,
    onShareClick: () -> Unit,
    onProfileClick: () -> Unit,
    onLogoClick: () -> Unit
) {
    Surface(
        color = CreamBackground,
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 9.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            // Right side in RTL: Emblem + HABLAMOS 2027
            Row(
                verticalAlignment = Alignment.CenterVertically,
                modifier = Modifier
                    .weight(1f, fill = false)
                    .clickable(onClick = onLogoClick)
            ) {
                Image(
                    painter = painterResource(id = R.drawable.academy_emblem),
                    contentDescription = "HABLAMOS 2027",
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .size(32.dp)
                        .clip(CircleShape)
                        .border(1.dp, GoldPrimary, CircleShape)
                )
                Spacer(Modifier.width(5.dp))
                Text(
                    text = "HABLAMOS 2027",
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    fontSize = 12.sp
                )
            }

            Spacer(Modifier.width(6.dp))

            // Left side in RTL: Dynamic user profile + Mail + Share + Settings
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Surface(
                    shape = RoundedCornerShape(50),
                    color = GoldSoft.copy(alpha = 0.6f),
                    border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.7f)),
                    modifier = Modifier.clickable(onClick = onProfileClick)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 5.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Box(
                            modifier = Modifier
                                .size(22.dp)
                                .background(DarkGreen, CircleShape),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = userName.firstOrNull()?.uppercase() ?: "ط",
                                color = Color.White,
                                fontWeight = FontWeight.Bold,
                                fontSize = 11.sp
                            )
                        }
                        Spacer(Modifier.width(3.dp))
                        Text(
                            text = userName.substringBefore(" ").take(9),
                            style = MaterialTheme.typography.labelMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }

                TopCircleIcon(icon = Icons.Rounded.MailOutline, description = "البريد", onClick = onMailClick)
                TopCircleIcon(icon = Icons.Rounded.Share, description = "مشاركة", onClick = onShareClick)
                TopCircleIcon(icon = Icons.Rounded.Settings, description = "الإعدادات", onClick = onSettingsClick)
            }
        }
    }
}

@Composable
private fun TopCircleIcon(
    icon: ImageVector,
    description: String,
    onClick: () -> Unit
) {
    Surface(
        shape = CircleShape,
        color = Color.White,
        border = BorderStroke(1.dp, CreamBorder),
        modifier = Modifier
            .size(31.dp)
            .clickable(onClick = onClick)
    ) {
        Box(contentAlignment = Alignment.Center) {
            Icon(
                imageVector = icon,
                contentDescription = description,
                tint = DarkGreen,
                modifier = Modifier.size(16.dp)
            )
        }
    }
}

@Composable
private fun HablamosBottomNavBar(
    activeRoute: String,
    onSelectTab: (String) -> Unit
) {
    Surface(
        color = RoyalNavy,
        shadowElevation = 6.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 8.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            bottomTabs.forEach { tab ->
                val isSelected = activeRoute == tab.route
                val shape = RoundedCornerShape(14.dp)
                Column(
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center,
                    modifier = Modifier
                        .clip(shape)
                        .background(if (isSelected) Color(0xFF1F2A38) else Color.Transparent)
                        .then(
                            if (isSelected) Modifier.border(1.5.dp, GoldPrimary, shape)
                            else Modifier
                        )
                        .clickable { onSelectTab(tab.route) }
                        .padding(horizontal = 12.dp, vertical = 7.dp)
                ) {
                    Icon(
                        imageVector = tab.icon,
                        contentDescription = tab.label,
                        tint = if (isSelected) GoldPrimary else Color.White.copy(alpha = 0.78f),
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        text = tab.label,
                        style = MaterialTheme.typography.labelMedium,
                        color = if (isSelected) GoldPrimary else Color.White.copy(alpha = 0.85f),
                        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                        maxLines = 1
                    )
                }
            }
        }
    }
}
