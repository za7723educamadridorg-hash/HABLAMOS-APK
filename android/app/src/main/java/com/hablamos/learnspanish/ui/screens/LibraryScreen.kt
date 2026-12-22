package com.hablamos.learnspanish.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.learnspanish.data.StoryItem
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.RubyRedLight
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun LibraryScreen(
    stories: List<StoryItem>,
    savedVocabCount: Int,
    onBackHome: () -> Unit,
    onOpenSavedVocab: () -> Unit,
    onOpenStory: (String) -> Unit
) {
    var selectedLevel by remember { mutableStateOf("الكل") }
    var search by remember { mutableStateOf("") }
    val levels = listOf("الكل", "A1", "A2", "B1", "B2", "C1", "C2")

    val filtered = remember(stories, selectedLevel, search) {
        stories.filter { s ->
            val levelOk = selectedLevel == "الكل" || s.level == selectedLevel
            val q = search.trim().lowercase()
            val queryOk = q.isEmpty() ||
                s.titleEs.lowercase().contains(q) ||
                s.titleAr.contains(q) ||
                s.categoryAr.contains(q)
            levelOk && queryOk
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Header card
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.35f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "BIBLIOTECA DE LECTURA",
                                style = MaterialTheme.typography.labelMedium,
                                color = RubyRed,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "مكتبة القراءة",
                                style = MaterialTheme.typography.headlineMedium,
                                color = DarkGreen
                            )
                        }
                        BackToHomeButton(onClick = onBackHome)
                    }
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = "اكتشف قصصاً ونصوصاً إسبانية أصيلة من A1 إلى C2 مع مفردات واختبارات فهم (${stories.count { it.isRead }}/${stories.size} مقروءة)",
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(10.dp))
                    OutlinedButton(
                        onClick = onOpenSavedVocab,
                        border = BorderStroke(1.dp, RubyRedLight),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Bookmark,
                            contentDescription = null,
                            tint = RubyRed,
                            modifier = Modifier.size(16.dp)
                        )
                        Spacer(Modifier.width(6.dp))
                        Text("المفردات المحفوظة ($savedVocabCount)", color = RubyRed, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }

        // Search
        item {
            OutlinedTextField(
                value = search,
                onValueChange = { search = it },
                placeholder = { Text("ابحث عن قصة بالعربية أو الإسبانية...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = TextSecondary) },
                singleLine = true,
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = Color.White,
                    unfocusedContainerColor = Color.White,
                    focusedBorderColor = RubyRed,
                    unfocusedBorderColor = CreamBorder
                ),
                modifier = Modifier.fillMaxWidth()
            )
        }

        // CEFR level chips
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("المستوى:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                levels.forEach { lvl ->
                    FilterLevelChip(
                        label = lvl,
                        selected = selectedLevel == lvl,
                        useGoldActive = true,
                        onClick = { selectedLevel = lvl }
                    )
                }
            }
        }

        items(filtered, key = { it.id }) { story ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(
                    1.dp,
                    if (story.isRead) DarkGreen.copy(alpha = 0.4f) else CreamBorder
                ),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenStory(story.id) }
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            CefrBadge(level = story.level)
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = story.categoryAr,
                                style = MaterialTheme.typography.labelMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                        if (story.isRead) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = null,
                                    tint = DarkGreen,
                                    modifier = Modifier.size(16.dp)
                                )
                                Spacer(Modifier.width(4.dp))
                                Text(
                                    text = if (story.totalQuestions > 0) "تمت · ${story.bestScore}/${story.totalQuestions}" else "مقروءة",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        } else {
                            Icon(
                                imageVector = Icons.Rounded.LocalLibrary,
                                contentDescription = null,
                                tint = RubyRed,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = story.titleEs,
                        style = MaterialTheme.typography.titleLarge,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = story.titleAr,
                        style = MaterialTheme.typography.titleMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = story.summaryAr,
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = "${story.vocabulary.size} مفردة · ${story.questions.size} أسئلة فهم",
                        style = MaterialTheme.typography.labelMedium,
                        color = RubyRed,
                        fontWeight = FontWeight.SemiBold
                    )
                }
            }
        }

        item { Spacer(Modifier.height(12.dp)) }
    }
}
