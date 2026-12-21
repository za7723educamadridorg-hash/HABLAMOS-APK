package com.hablamos.app.ui.screens

import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.RadioButtonUnchecked
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.data.CefrLevel
import com.hablamos.app.data.LessonSummary
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalGold
import com.hablamos.app.ui.theme.RoyalGoldSoft
import com.hablamos.app.ui.theme.RoyalMuted
import com.hablamos.app.ui.theme.RoyalSuccess

@Composable
fun LessonsScreen(
    lessons: List<LessonSummary>,
    selectedLevel: CefrLevel,
    searchQuery: String,
    showBookmarkedOnly: Boolean,
    onLevelSelected: (CefrLevel) -> Unit,
    onSearchChanged: (String) -> Unit,
    onToggleBookmarkedFilter: () -> Unit,
    onToggleBookmark: (String) -> Unit,
    onOpenLesson: (String) -> Unit
) {
    Column(modifier = Modifier.fillMaxSize()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = onSearchChanged,
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("ابحث في 140 قاعدة نحوية بالعربية أو الإسبانية...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { onSearchChanged("") }) {
                            Icon(Icons.Rounded.Close, contentDescription = "مسح البحث")
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(14.dp)
            )

            LazyRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                item {
                    FilterChip(
                        selected = showBookmarkedOnly,
                        onClick = onToggleBookmarkedFilter,
                        label = { Text("المحفوظة") },
                        leadingIcon = {
                            Icon(
                                imageVector = if (showBookmarkedOnly) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                contentDescription = null,
                                modifier = Modifier.size(16.dp)
                            )
                        },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = RoyalGoldSoft,
                            selectedLabelColor = RoyalEmerald
                        )
                    )
                }
                items(CefrLevel.entries) { level ->
                    FilterChip(
                        selected = selectedLevel == level,
                        onClick = { onLevelSelected(level) },
                        label = {
                            Text(if (level == CefrLevel.ALL) level.labelAr else level.code)
                        },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = RoyalEmerald,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }

            Text(
                text = "عدد الدروس المعروضة: ${lessons.size}",
                style = MaterialTheme.typography.labelMedium,
                color = RoyalMuted
            )
        }

        if (lessons.isEmpty()) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(32.dp),
                verticalArrangement = Arrangement.Center,
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "لا توجد دروس مطابقة لبحثك.",
                    style = MaterialTheme.typography.titleMedium,
                    color = RoyalMuted
                )
            }
        } else {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                items(items = lessons, key = { it.id }) { lesson ->
                    LessonListItem(
                        lesson = lesson,
                        onClick = { onOpenLesson(lesson.id) },
                        onToggleBookmark = { onToggleBookmark(lesson.id) }
                    )
                }
            }
        }
    }
}

@Composable
private fun LessonListItem(
    lesson: LessonSummary,
    onClick: () -> Unit,
    onToggleBookmark: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.5.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalAlignment = Alignment.Top,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Icon(
                imageVector = if (lesson.isCompleted) Icons.Rounded.CheckCircle else Icons.Rounded.RadioButtonUnchecked,
                contentDescription = null,
                tint = if (lesson.isCompleted) RoyalSuccess else RoyalMuted.copy(alpha = 0.5f),
                modifier = Modifier
                    .padding(top = 2.dp)
                    .size(22.dp)
            )

            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    LevelBadge(level = lesson.level)
                    Text(
                        text = "درس #${lesson.orderIndex}",
                        style = MaterialTheme.typography.labelMedium,
                        color = RoyalMuted
                    )
                    if (lesson.bestQuizScore > 0) {
                        Text(
                            text = "أفضل نتيجة: ${lesson.bestQuizScore}/${lesson.totalQuizQuestions}",
                            style = MaterialTheme.typography.labelMedium,
                            color = RoyalSuccess
                        )
                    }
                }
                Text(
                    text = lesson.titleAr,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = lesson.titleEs,
                    style = MaterialTheme.typography.bodyMedium,
                    color = RoyalMuted
                )
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = "3 أمثلة مترجمة • 3 تمارين متدرجة",
                    style = MaterialTheme.typography.labelMedium,
                    color = RoyalEmerald
                )
            }

            IconButton(onClick = onToggleBookmark) {
                Icon(
                    imageVector = if (lesson.isBookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                    contentDescription = "حفظ الدرس",
                    tint = if (lesson.isBookmarked) RoyalGold else RoyalMuted
                )
            }
        }
    }
}

@Composable
fun LevelBadge(level: String) {
    Surface(
        color = when (level) {
            "A1", "A2" -> Color(0xFFD1FAE5)
            "B1", "B2" -> Color(0xFFFEF3C7)
            else -> Color(0xFFEDE9FE)
        },
        shape = RoundedCornerShape(8.dp)
    ) {
        Text(
            text = level,
            style = MaterialTheme.typography.labelMedium,
            color = when (level) {
                "A1", "A2" -> Color(0xFF065F46)
                "B1", "B2" -> Color(0xFF92400E)
                else -> Color(0xFF5B21B6)
            },
            modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp),
            fontWeight = FontWeight.Bold
        )
    }
}
