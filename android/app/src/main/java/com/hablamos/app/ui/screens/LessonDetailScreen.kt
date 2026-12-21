package com.hablamos.app.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalGold
import com.hablamos.app.ui.theme.RoyalGoldSoft
import com.hablamos.app.ui.theme.RoyalMuted
import com.hablamos.app.ui.theme.RoyalSuccess
import com.hablamos.app.viewmodel.LessonDetailState

@Composable
fun LessonDetailScreen(
    state: LessonDetailState,
    onSpeakSpanish: (String) -> Unit,
    onToggleBookmark: (String) -> Unit,
    onToggleCompleted: (String, Boolean) -> Unit,
    onStartQuiz: (String) -> Unit
) {
    if (state.isLoading || state.lesson == null) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            CircularProgressIndicator(color = RoyalEmerald)
        }
        return
    }

    val lesson = state.lesson

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            LevelBadge(level = lesson.level)
                            Text(
                                text = "قاعدة رقم ${lesson.orderIndex}",
                                style = MaterialTheme.typography.labelMedium,
                                color = RoyalMuted
                            )
                        }
                        IconButton(onClick = { onToggleBookmark(lesson.id) }) {
                            Icon(
                                imageVector = if (lesson.isBookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                contentDescription = "حفظ الدرس",
                                tint = if (lesson.isBookmarked) RoyalGold else RoyalMuted
                            )
                        }
                    }

                    Text(
                        text = lesson.titleAr,
                        style = MaterialTheme.typography.headlineSmall
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = lesson.titleEs,
                            style = MaterialTheme.typography.titleMedium,
                            color = RoyalEmerald,
                            modifier = Modifier.weight(1f)
                        )
                        IconButton(onClick = { onSpeakSpanish(lesson.titleEs) }) {
                            Icon(
                                imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                                contentDescription = "نطق العنوان بالإسبانية",
                                tint = RoyalEmerald
                            )
                        }
                    }
                    Text(
                        text = lesson.summaryAr,
                        style = MaterialTheme.typography.bodyLarge
                    )
                }
            }
        }

        item {
            Text(
                text = "الشرح والأمثلة التطبيقية",
                style = MaterialTheme.typography.titleMedium,
                modifier = Modifier.padding(top = 4.dp)
            )
        }

        items(state.examples) { example ->
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "${example.orderIndex}. ${example.titleAr}",
                        style = MaterialTheme.typography.titleMedium,
                        color = RoyalEmerald
                    )
                    Text(
                        text = example.explanationAr,
                        style = MaterialTheme.typography.bodyMedium
                    )
                    if (example.formula.isNotBlank()) {
                        Surface(
                            color = RoyalGoldSoft.copy(alpha = 0.5f),
                            shape = RoundedCornerShape(10.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = example.formula,
                                style = MaterialTheme.typography.labelMedium,
                                color = RoyalEmerald,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                    Surface(
                        color = Color(0xFFF3F6F4),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = example.exampleEs,
                                    style = MaterialTheme.typography.bodyLarge,
                                    fontWeight = FontWeight.SemiBold,
                                    color = Color(0xFF0F2B22),
                                    modifier = Modifier.weight(1f)
                                )
                                IconButton(
                                    onClick = { onSpeakSpanish(example.exampleEs) },
                                    modifier = Modifier.size(36.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                                        contentDescription = "استماع للمثال",
                                        tint = RoyalEmerald
                                    )
                                }
                            }
                            Text(
                                text = example.exampleAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = RoyalMuted
                            )
                        }
                    }
                }
            }
        }

        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp, bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Button(
                    onClick = { onStartQuiz(lesson.id) },
                    colors = ButtonDefaults.buttonColors(containerColor = RoyalEmerald),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null)
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("بدء التمارين (${state.quizCount} أسئلة: سهل / متوسط / صعب)")
                }

                OutlinedButton(
                    onClick = { onToggleCompleted(lesson.id, !lesson.isCompleted) },
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(
                        imageVector = Icons.Rounded.CheckCircle,
                        contentDescription = null,
                        tint = if (lesson.isCompleted) RoyalSuccess else RoyalEmerald
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(if (lesson.isCompleted) "تم إتمام الدرس" else "تحديد الدرس كمكتمل")
                }
            }
        }
    }
}
