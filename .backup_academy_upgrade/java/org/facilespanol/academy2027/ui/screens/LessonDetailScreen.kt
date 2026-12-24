package org.facilespanol.academy2027.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.LessonDetail
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun LessonDetailScreen(
    detail: LessonDetail?,
    onBack: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onToggleBookmark: (String, Boolean) -> Unit,
    onStartQuiz: (String) -> Unit
) {
    if (detail == null) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("جارٍ تحميل الدرس...", style = MaterialTheme.typography.titleLarge, color = DarkGreen)
        }
        return
    }

    val lesson = detail.lesson

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                BackToHomeButton(onClick = onBack, label = "القواعد")
                Row(verticalAlignment = Alignment.CenterVertically) {
                    CefrBadge(level = lesson.level)
                    IconButton(onClick = { onToggleBookmark(lesson.id, lesson.bookmarked) }) {
                        Icon(
                            imageVector = if (lesson.bookmarked) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                            contentDescription = "حفظ",
                            tint = if (lesson.bookmarked) GoldPrimary else DarkGreen
                        )
                    }
                }
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Text(
                        text = "الدرس ${lesson.orderIndex} · ${lesson.level}",
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldPrimary
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = lesson.titleEs,
                        style = MaterialTheme.typography.headlineMedium,
                        color = Color.White,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = lesson.titleAr,
                        style = MaterialTheme.typography.titleMedium,
                        color = GoldSoft
                    )
                    Spacer(Modifier.height(10.dp))
                    OutlinedButton(
                        onClick = { onSpeak(lesson.titleEs, 0.95f) },
                        border = BorderStroke(1.dp, GoldPrimary),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("استمع للعنوان", color = GoldPrimary)
                    }
                }
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("الشرح المبسط", style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.height(8.dp))
                    Text(lesson.summaryAr, style = MaterialTheme.typography.bodyLarge, color = DarkGreen)
                }
            }
        }

        item {
            Text(
                text = "أمثلة تطبيقية (${detail.examples.size})",
                style = MaterialTheme.typography.titleLarge,
                color = DarkGreen
            )
        }

        items(detail.examples, key = { it.id }) { ex ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    if (ex.titleAr.isNotBlank()) {
                        Text(ex.titleAr, style = MaterialTheme.typography.labelLarge, color = GoldDark, fontWeight = FontWeight.Bold)
                        Spacer(Modifier.height(4.dp))
                    }
                    if (ex.formula.isNotBlank()) {
                        Card(
                            shape = RoundedCornerShape(10.dp),
                            colors = CardDefaults.cardColors(containerColor = GoldSoft),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = "القاعدة: ${ex.formula}",
                                style = MaterialTheme.typography.labelLarge,
                                color = DarkGreen,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp)
                            )
                        }
                        Spacer(Modifier.height(6.dp))
                    }
                    if (ex.explanationAr.isNotBlank()) {
                        Text(ex.explanationAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Spacer(Modifier.height(8.dp))
                    }
                    Card(
                        shape = RoundedCornerShape(12.dp),
                        colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(ex.exampleEs, style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                                Text(ex.exampleAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                            }
                            OutlinedButton(
                                onClick = { onSpeak(ex.exampleEs, 0.9f) },
                                border = BorderStroke(1.dp, CreamBorder),
                                shape = RoundedCornerShape(10.dp),
                                contentPadding = PaddingValues(horizontal = 8.dp, vertical = 4.dp)
                            ) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                            }
                        }
                    }
                }
            }
        }

        if (detail.quiz.isNotEmpty()) {
            item {
                Button(
                    onClick = { onStartQuiz(lesson.id) },
                    colors = ButtonDefaults.buttonColors(
                        containerColor = GoldPrimary,
                        contentColor = DarkGreen
                    ),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp)
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = "ابدأ اختبار الدرس (خيارات عشوائية) · ${detail.quiz.size} أسئلة",
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
