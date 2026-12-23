package org.facilespanol.academy2027.ui.screens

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
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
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
import org.facilespanol.academy2027.database.GrammarLessonEntity
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun LessonsScreen(
    lessons: List<GrammarLessonEntity>,
    onBackHome: () -> Unit,
    onOpenLesson: (String) -> Unit,
    onToggleBookmark: (String, Boolean) -> Unit
) {
    var selectedLevel by remember { mutableStateOf("الكل") }
    var search by remember { mutableStateOf("") }
    var onlyBookmarked by remember { mutableStateOf(false) }

    val levels = listOf("الكل", "A1", "A2", "B1", "B2", "C1", "C2")

    val filtered = remember(lessons, selectedLevel, search, onlyBookmarked) {
        lessons.filter { l ->
            val lvlOk = selectedLevel == "الكل" || l.level == selectedLevel
            val bmOk = !onlyBookmarked || l.bookmarked
            val q = search.trim().lowercase()
            val qOk = q.isEmpty() ||
                l.titleEs.lowercase().contains(q) ||
                l.titleAr.contains(q) ||
                l.summaryAr.contains(q)
            lvlOk && bmOk && qOk
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "أكاديمية القواعد (A1-C2)",
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen
                        )
                        Text(
                            text = "${lessons.size} درساً · ${lessons.count { it.completed }} مكتمل · شرح عربي وأمثلة واختبارات",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                    }
                    BackToHomeButton(onClick = onBackHome)
                }
            }
        }

        item {
            OutlinedTextField(
                value = search,
                onValueChange = { search = it },
                placeholder = { Text("ابحث في القواعد (مثال: Presente, Ser, Estar)...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = TextSecondary) },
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

        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                levels.forEach { lvl ->
                    FilterLevelChip(
                        label = lvl,
                        selected = selectedLevel == lvl,
                        useGoldActive = true,
                        onClick = { selectedLevel = lvl }
                    )
                }
                FilterCategoryChip(
                    label = "المفضلة",
                    selected = onlyBookmarked,
                    activeColor = DarkGreen,
                    onClick = { onlyBookmarked = !onlyBookmarked }
                )
            }
        }

        items(filtered, key = { it.id }) { lesson ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(
                    1.dp,
                    if (lesson.completed) DarkGreen.copy(alpha = 0.45f) else CreamBorder
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenLesson(lesson.id) }
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            CefrBadge(level = lesson.level)
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = "الدرس ${lesson.orderIndex}",
                                style = MaterialTheme.typography.labelMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.Bold
                            )
                            if (lesson.completed) {
                                Spacer(Modifier.width(6.dp))
                                Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                            }
                        }
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = lesson.titleEs,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = lesson.titleAr,
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                        if (lesson.totalQuestions > 0) {
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "أفضل نتيجة: ${lesson.bestScore}/${lesson.totalQuestions}",
                                style = MaterialTheme.typography.labelMedium,
                                color = DarkGreen,
                                fontWeight = FontWeight.SemiBold
                            )
                        }
                    }
                    IconButton(onClick = { onToggleBookmark(lesson.id, lesson.bookmarked) }) {
                        Icon(
                            imageVector = if (lesson.bookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                            contentDescription = "حفظ",
                            tint = if (lesson.bookmarked) GoldPrimary else TextSecondary
                        )
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
