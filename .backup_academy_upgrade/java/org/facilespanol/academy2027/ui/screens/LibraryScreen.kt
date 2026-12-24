package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.LevelContentLoader
import org.facilespanol.academy2027.data.LibraryGrammarItem
import org.facilespanol.academy2027.data.LibraryLessonItem
import org.facilespanol.academy2027.data.LibrarySentenceItem
import org.facilespanol.academy2027.data.LibraryVocabItem
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.DarkGreenSoft
import org.facilespanol.academy2027.ui.theme.EmeraldGradientBrush
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

private enum class LibraryTab(val index: Int, val icon: ImageVector) {
    VOCAB(0, Icons.Rounded.MenuBook),
    SENTENCES(1, Icons.Rounded.FormatQuote),
    GRAMMAR(2, Icons.Rounded.School),
    LESSONS(3, Icons.Rounded.AutoStories)
}

@Composable
fun LibraryScreen(
    strings: AppStrings,
    userLevel: String,
    initialTab: Int = 0,
    completedLessonIds: Set<String> = emptySet(),
    onSpeak: (String, Float) -> Unit,
    onOpenLesson: (String) -> Unit,
    onStartSentenceQuiz: (LibrarySentenceItem) -> Unit,
    onStartLevelVocabQuiz: (List<LibraryVocabItem>, String) -> Unit,
    onStartSentencesBatchQuiz: (List<LibrarySentenceItem>, String) -> Unit
) {
    val context = LocalContext.current
    val levelOptions = listOf("ALL", "A1", "A2", "B1", "B2")

    var selectedTab by remember(initialTab) { mutableIntStateOf(initialTab.coerceIn(0, 3)) }
    var selectedLevel by remember(userLevel) { mutableStateOf(if (userLevel in LevelContentLoader.levels) userLevel else "A1") }
    var searchQuery by remember { mutableStateOf("") }
    var isLoading by remember { mutableStateOf(true) }

    var vocabItems by remember { mutableStateOf<List<LibraryVocabItem>>(emptyList()) }
    var sentenceItems by remember { mutableStateOf<List<LibrarySentenceItem>>(emptyList()) }
    var grammarItems by remember { mutableStateOf<List<LibraryGrammarItem>>(emptyList()) }
    var lessonItems by remember { mutableStateOf<List<LibraryLessonItem>>(emptyList()) }

    // Load only the selected level (or all 4 levels when ALL selected) on demand
    LaunchedEffect(selectedTab, selectedLevel) {
        isLoading = true
        val targetLevels = if (selectedLevel == "ALL") LevelContentLoader.levels else listOf(selectedLevel)
        when (selectedTab) {
            LibraryTab.VOCAB.index -> {
                vocabItems = targetLevels.flatMap { LevelContentLoader.loadVocab(context, it) }
            }
            LibraryTab.SENTENCES.index -> {
                sentenceItems = targetLevels.flatMap { LevelContentLoader.loadSentences(context, it) }
            }
            LibraryTab.GRAMMAR.index -> {
                grammarItems = targetLevels.flatMap { LevelContentLoader.loadGrammar(context, it) }
            }
            LibraryTab.LESSONS.index -> {
                lessonItems = targetLevels.flatMap { LevelContentLoader.loadLessons(context, it) }
            }
        }
        isLoading = false
    }

    val query = searchQuery.trim().lowercase()

    val filteredVocab = remember(vocabItems, query) {
        if (query.isBlank()) vocabItems
        else vocabItems.filter {
            it.spanish.lowercase().contains(query) ||
                it.arabic.lowercase().contains(query) ||
                it.categoryAr.lowercase().contains(query)
        }
    }
    val filteredSentences = remember(sentenceItems, query) {
        if (query.isBlank()) sentenceItems
        else sentenceItems.filter {
            it.spanish.lowercase().contains(query) ||
                it.arabic.lowercase().contains(query) ||
                it.categoryAr.lowercase().contains(query)
        }
    }
    val filteredGrammar = remember(grammarItems, query) {
        if (query.isBlank()) grammarItems
        else grammarItems.filter {
            it.titleEs.lowercase().contains(query) ||
                it.titleAr.lowercase().contains(query) ||
                it.explanationAr.lowercase().contains(query)
        }
    }
    val filteredLessons = remember(lessonItems, query) {
        if (query.isBlank()) lessonItems
        else lessonItems.filter {
            it.titleEs.lowercase().contains(query) ||
                it.titleAr.lowercase().contains(query) ||
                it.number.toString() == query
        }
    }

    val totalLoadedCount = when (selectedTab) {
        LibraryTab.VOCAB.index -> vocabItems.size
        LibraryTab.SENTENCES.index -> sentenceItems.size
        LibraryTab.GRAMMAR.index -> grammarItems.size
        else -> lessonItems.size
    }
    val filteredCount = when (selectedTab) {
        LibraryTab.VOCAB.index -> filteredVocab.size
        LibraryTab.SENTENCES.index -> filteredSentences.size
        LibraryTab.GRAMMAR.index -> filteredGrammar.size
        else -> filteredLessons.size
    }
    val progressRatio = when (selectedTab) {
        LibraryTab.LESSONS.index -> {
            if (lessonItems.isEmpty()) 0f
            else lessonItems.count { it.id in completedLessonIds }.toFloat() / lessonItems.size.toFloat()
        }
        else -> if (totalLoadedCount == 0) 0f else (filteredCount.toFloat() / totalLoadedCount.toFloat()).coerceIn(0f, 1f)
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // 1. Gradient Header + Progress + Real Counters
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                        .padding(20.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(46.dp)
                                .background(GoldPrimary.copy(alpha = 0.22f), RoundedCornerShape(14.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.LocalLibrary,
                                contentDescription = null,
                                tint = GoldBright,
                                modifier = Modifier.size(26.dp)
                            )
                        }
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = strings.libraryTitle,
                                style = MaterialTheme.typography.headlineMedium,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Text(
                                text = strings.vocabCountNote,
                                style = MaterialTheme.typography.bodyMedium,
                                color = GoldBright
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    // Total dataset summary row
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        LibraryMiniStat(value = "900", label = strings.libraryTabVocab)
                        LibraryMiniStat(value = "1000", label = strings.libraryTabSentences)
                        LibraryMiniStat(value = "2000", label = strings.libraryTabGrammar)
                        LibraryMiniStat(value = "120", label = strings.libraryTabLessons)
                    }

                    Spacer(Modifier.height(12.dp))

                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = Color.White.copy(alpha = 0.12f),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = if (selectedTab == LibraryTab.LESSONS.index) strings.progressLabel else strings.itemsCountFmt(filteredCount),
                                    style = MaterialTheme.typography.labelLarge,
                                    color = Color.White
                                )
                                Text(
                                    text = if (selectedTab == LibraryTab.LESSONS.index) {
                                        "${lessonItems.count { it.id in completedLessonIds }} / ${lessonItems.size}"
                                    } else {
                                        if (selectedLevel == "ALL") strings.allLevelsLabel else selectedLevel
                                    },
                                    style = MaterialTheme.typography.labelLarge,
                                    color = GoldBright
                                )
                            }
                            Spacer(Modifier.height(6.dp))
                            LinearProgressIndicator(
                                progress = { progressRatio },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(7.dp)
                                    .clip(RoundedCornerShape(8.dp)),
                                color = GoldBright,
                                trackColor = Color.White.copy(alpha = 0.2f)
                            )
                        }
                    }
                }
            }
        }

        // 2. Internal 4 Tabs inside Library
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                LibraryTab.entries.forEach { tab ->
                    val label = when (tab) {
                        LibraryTab.VOCAB -> strings.libraryTabVocab
                        LibraryTab.SENTENCES -> strings.libraryTabSentences
                        LibraryTab.GRAMMAR -> strings.libraryTabGrammar
                        LibraryTab.LESSONS -> strings.libraryTabLessons
                    }
                    val active = selectedTab == tab.index
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = if (active) DarkGreen else Color.White,
                        border = BorderStroke(1.dp, if (active) GoldPrimary else CreamBorder),
                        shadowElevation = if (active) 4.dp else 1.dp,
                        modifier = Modifier.clickable {
                            selectedTab = tab.index
                            searchQuery = ""
                        }
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Icon(
                                imageVector = tab.icon,
                                contentDescription = null,
                                tint = if (active) GoldBright else DarkGreen,
                                modifier = Modifier.size(18.dp)
                            )
                            Text(
                                text = label,
                                style = MaterialTheme.typography.labelLarge,
                                color = if (active) GoldBright else DarkGreen,
                                fontWeight = FontWeight.Bold,
                                maxLines = 1
                            )
                        }
                    }
                }
            }
        }

        // 3. Search Bar
        item {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text(strings.searchPlaceholder) },
                leadingIcon = {
                    Icon(Icons.Rounded.Search, contentDescription = null, tint = DarkGreen)
                },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { searchQuery = "" }) {
                            Icon(Icons.Rounded.Close, contentDescription = null, tint = TextSecondary)
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = Color.White,
                    unfocusedContainerColor = Color.White,
                    focusedBorderColor = DarkGreen,
                    unfocusedBorderColor = CreamBorder
                ),
                modifier = Modifier.fillMaxWidth()
            )
        }

        // 4. CEFR Level Filter Chips + Quick Quiz CTA
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    levelOptions.forEach { lvl ->
                        val active = selectedLevel == lvl
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = if (active) GoldPrimary else Color.White,
                            border = BorderStroke(1.dp, if (active) GoldDark else CreamBorder),
                            modifier = Modifier.clickable { selectedLevel = lvl }
                        ) {
                            Text(
                                text = if (lvl == "ALL") strings.allLevelsLabel else lvl,
                                color = DarkGreen,
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.ExtraBold,
                                modifier = Modifier.padding(horizontal = 16.dp, vertical = 9.dp)
                            )
                        }
                    }
                }

                if (!isLoading && selectedTab == LibraryTab.VOCAB.index && filteredVocab.size >= 4) {
                    QuickQuizBannerButton(
                        label = "${strings.quizBtn} · ${strings.libraryTabVocab} (${if (selectedLevel == "ALL") strings.allLevelsLabel else selectedLevel})",
                        onClick = {
                            onStartLevelVocabQuiz(
                                filteredVocab,
                                if (selectedLevel == "ALL") "A1-B2" else selectedLevel
                            )
                        }
                    )
                } else if (!isLoading && selectedTab == LibraryTab.SENTENCES.index && filteredSentences.isNotEmpty()) {
                    QuickQuizBannerButton(
                        label = "${strings.quizBtn} · ${strings.libraryTabSentences} (${if (selectedLevel == "ALL") strings.allLevelsLabel else selectedLevel})",
                        onClick = {
                            onStartSentencesBatchQuiz(
                                filteredSentences,
                                if (selectedLevel == "ALL") "A1-B2" else selectedLevel
                            )
                        }
                    )
                }
            }
        }

        // 5. Loading / Empty / Content List
        if (isLoading) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(32.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        CircularProgressIndicator(color = GoldPrimary)
                        Text(strings.loadingContent, color = TextSecondary)
                    }
                }
            }
        } else if (filteredCount == 0) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = strings.noResults,
                        style = MaterialTheme.typography.titleMedium,
                        color = TextSecondary,
                        textAlign = TextAlign.Center,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(32.dp)
                    )
                }
            }
        } else {
            when (selectedTab) {
                LibraryTab.VOCAB.index -> {
                    items(filteredVocab, key = { it.id }) { word ->
                        VocabLibraryCard(word = word, listenLabel = strings.listenLabel, onSpeak = onSpeak)
                    }
                }
                LibraryTab.SENTENCES.index -> {
                    items(filteredSentences, key = { it.id }) { sentence ->
                        SentenceLibraryCard(
                            sentence = sentence,
                            listenLabel = strings.listenLabel,
                            quizLabel = strings.quizBtn,
                            onSpeak = onSpeak,
                            onQuiz = { onStartSentenceQuiz(sentence) }
                        )
                    }
                }
                LibraryTab.GRAMMAR.index -> {
                    items(filteredGrammar, key = { it.id }) { rule ->
                        GrammarLibraryCard(
                            rule = rule,
                            listenLabel = strings.listenLabel,
                            openLessonLabel = strings.openLessonBtn,
                            onSpeak = onSpeak,
                            onOpenLesson = {
                                if (rule.lessonId.isNotBlank()) onOpenLesson(rule.lessonId)
                            }
                        )
                    }
                }
                LibraryTab.LESSONS.index -> {
                    items(filteredLessons, key = { it.id }) { lesson ->
                        LessonLibraryCard(
                            lesson = lesson,
                            isCompleted = lesson.id in completedLessonIds,
                            completedLabel = strings.completedLabel,
                            openLessonLabel = strings.openLessonBtn,
                            vocabLabel = strings.libraryTabVocab,
                            quizLabel = strings.quizBtn,
                            onClick = { onOpenLesson(lesson.id) }
                        )
                    }
                }
            }
        }

        item { Spacer(Modifier.height(10.dp)) }
    }
}

@Composable
private fun LibraryMiniStat(value: String, label: String) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(
            text = value,
            style = MaterialTheme.typography.titleLarge,
            color = GoldBright,
            fontWeight = FontWeight.ExtraBold
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = Color.White.copy(alpha = 0.9f),
            maxLines = 1
        )
    }
}

@Composable
private fun QuickQuizBannerButton(label: String, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(EmeraldGradientBrush)
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 12.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Icon(Icons.Rounded.Quiz, contentDescription = null, tint = GoldBright, modifier = Modifier.size(18.dp))
            Text(
                text = label,
                color = GoldBright,
                style = MaterialTheme.typography.labelLarge,
                fontWeight = FontWeight.ExtraBold
            )
        }
    }
}

@Composable
private fun VocabLibraryCard(
    word: LibraryVocabItem,
    listenLabel: String,
    onSpeak: (String, Float) -> Unit
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 6.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    CefrBadge(level = word.level)
                    if (word.categoryAr.isNotBlank()) {
                        Text(
                            text = word.categoryAr,
                            style = MaterialTheme.typography.labelMedium,
                            color = TextSecondary
                        )
                    }
                }
                Surface(
                    shape = CircleShape,
                    color = DarkGreenSoft,
                    modifier = Modifier
                        .size(40.dp)
                        .clickable { onSpeak(word.spanish, 0.9f) }
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(
                            imageVector = Icons.Rounded.VolumeUp,
                            contentDescription = listenLabel,
                            tint = DarkGreen,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                }
            }

            Spacer(Modifier.height(10.dp))

            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                Text(
                    text = word.spanish,
                    style = MaterialTheme.typography.headlineMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold,
                    modifier = Modifier.fillMaxWidth()
                )
            }
            if (word.phonetic.isNotBlank()) {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                    Text(
                        text = "/${word.phonetic}/",
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
            Spacer(Modifier.height(4.dp))
            Text(
                text = word.arabic,
                style = MaterialTheme.typography.titleMedium,
                color = DarkGreenMid,
                fontWeight = FontWeight.Bold
            )

            if (word.exampleEs.isNotBlank()) {
                Spacer(Modifier.height(10.dp))
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = CreamSurfaceMuted,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(
                                text = word.exampleEs,
                                style = MaterialTheme.typography.bodyMedium,
                                color = DarkGreen,
                                fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                        if (word.exampleAr.isNotBlank()) {
                            Spacer(Modifier.height(2.dp))
                            Text(
                                text = word.exampleAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun SentenceLibraryCard(
    sentence: LibrarySentenceItem,
    listenLabel: String,
    quizLabel: String,
    onSpeak: (String, Float) -> Unit,
    onQuiz: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 6.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    CefrBadge(level = sentence.level)
                    if (sentence.categoryAr.isNotBlank()) {
                        Text(
                            text = sentence.categoryAr,
                            style = MaterialTheme.typography.labelMedium,
                            color = TextSecondary
                        )
                    }
                }
                Surface(
                    shape = CircleShape,
                    color = DarkGreenSoft,
                    modifier = Modifier
                        .size(40.dp)
                        .clickable { onSpeak(sentence.spanish, 0.9f) }
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(Icons.Rounded.VolumeUp, contentDescription = listenLabel, tint = DarkGreen, modifier = Modifier.size(20.dp))
                    }
                }
            }
            Spacer(Modifier.height(10.dp))
            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                Text(
                    text = sentence.spanish,
                    style = MaterialTheme.typography.titleLarge,
                    color = DarkGreen,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier.fillMaxWidth()
                )
            }
            Spacer(Modifier.height(6.dp))
            Text(
                text = sentence.arabic,
                style = MaterialTheme.typography.bodyLarge,
                color = TextSecondary
            )
            if (sentence.options.size >= 2) {
                Spacer(Modifier.height(12.dp))
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = GoldSoft,
                    border = BorderStroke(1.dp, GoldPrimary),
                    modifier = Modifier.clickable(onClick = onQuiz)
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Icon(Icons.Rounded.Quiz, contentDescription = null, tint = GoldDark, modifier = Modifier.size(18.dp))
                        Text(quizLabel, color = DarkGreen, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }
    }
}

@Composable
private fun GrammarLibraryCard(
    rule: LibraryGrammarItem,
    listenLabel: String,
    openLessonLabel: String,
    onSpeak: (String, Float) -> Unit,
    onOpenLesson: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 6.dp),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                CefrBadge(level = rule.level)
                if (rule.lessonId.isNotBlank()) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = DarkGreenSoft,
                        modifier = Modifier.clickable(onClick = onOpenLesson)
                    ) {
                        Text(
                            text = openLessonLabel,
                            color = DarkGreen,
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                        )
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                Text(
                    text = rule.titleEs,
                    style = MaterialTheme.typography.titleLarge,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold,
                    modifier = Modifier.fillMaxWidth()
                )
            }
            Text(
                text = rule.titleAr,
                style = MaterialTheme.typography.titleMedium,
                color = GoldDark,
                fontWeight = FontWeight.Bold
            )
            if (rule.explanationAr.isNotBlank()) {
                Spacer(Modifier.height(6.dp))
                Text(
                    text = rule.explanationAr,
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextSecondary
                )
            }
            if (rule.example1Es.isNotBlank()) {
                Spacer(Modifier.height(10.dp))
                GrammarExampleRow(rule.example1Es, rule.example1Ar, listenLabel, onSpeak)
            }
            if (rule.example2Es.isNotBlank()) {
                Spacer(Modifier.height(6.dp))
                GrammarExampleRow(rule.example2Es, rule.example2Ar, listenLabel, onSpeak)
            }
        }
    }
}

@Composable
private fun GrammarExampleRow(
    es: String,
    ar: String,
    listenLabel: String,
    onSpeak: (String, Float) -> Unit
) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = CreamSurfaceMuted,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Column(modifier = Modifier.weight(1f)) {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                    Text(
                        text = es,
                        style = MaterialTheme.typography.bodyMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
                if (ar.isNotBlank()) {
                    Text(text = ar, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                }
            }
            IconButton(
                onClick = { onSpeak(es, 0.9f) },
                modifier = Modifier.size(32.dp)
            ) {
                Icon(Icons.Rounded.VolumeUp, contentDescription = listenLabel, tint = DarkGreen, modifier = Modifier.size(18.dp))
            }
        }
    }
}

@Composable
private fun LessonLibraryCard(
    lesson: LibraryLessonItem,
    isCompleted: Boolean,
    completedLabel: String,
    openLessonLabel: String,
    vocabLabel: String,
    quizLabel: String,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, if (isCompleted) GoldPrimary else CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 6.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Box(
                        modifier = Modifier
                            .size(44.dp)
                            .background(if (isCompleted) GoldPrimary else DarkGreen, RoundedCornerShape(14.dp)),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "${lesson.number}",
                            color = if (isCompleted) DarkGreen else GoldBright,
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = lesson.titleAr,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(
                                text = lesson.titleEs,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }
                }
                CefrBadge(level = lesson.level)
            }

            Spacer(Modifier.height(10.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "${lesson.vocab.size} $vocabLabel",
                        style = MaterialTheme.typography.labelMedium,
                        color = TextSecondary
                    )
                    Text(
                        text = "· ${lesson.quiz.size} $quizLabel",
                        style = MaterialTheme.typography.labelMedium,
                        color = TextSecondary
                    )
                    if (isCompleted) {
                        Icon(Icons.Rounded.CheckCircle, contentDescription = completedLabel, tint = GoldDark, modifier = Modifier.size(16.dp))
                    }
                }
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = DarkGreenSoft
                ) {
                    Text(
                        text = openLessonLabel,
                        color = DarkGreen,
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                    )
                }
            }
        }
    }
}
