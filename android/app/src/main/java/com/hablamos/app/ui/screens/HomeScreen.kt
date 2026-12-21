package com.hablamos.app.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.OfflinePin
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.Translate
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.data.CefrLevel
import com.hablamos.app.data.LessonSummary
import com.hablamos.app.data.ProgressSnapshot
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalEmeraldDeep
import com.hablamos.app.ui.theme.RoyalGold
import com.hablamos.app.ui.theme.RoyalGoldSoft
import com.hablamos.app.ui.theme.RoyalMuted

@Composable
fun HomeScreen(
    progress: ProgressSnapshot,
    nextLesson: LessonSummary?,
    onOpenLesson: (String) -> Unit,
    onSelectLevel: (CefrLevel) -> Unit,
    onOpenLessonsTab: () -> Unit,
    onOpenVocabTab: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.Transparent),
                modifier = Modifier.fillMaxWidth()
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(
                            Brush.linearGradient(
                                colors = listOf(RoyalEmerald, RoyalEmeraldDeep)
                            )
                        )
                        .padding(20.dp)
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Surface(
                                color = RoyalGold.copy(alpha = 0.2f),
                                shape = RoundedCornerShape(50)
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.OfflinePin,
                                        contentDescription = null,
                                        tint = RoyalGold,
                                        modifier = Modifier.size(16.dp)
                                    )
                                    Text(
                                        text = "يعمل 100% دون إنترنت",
                                        style = MaterialTheme.typography.labelMedium,
                                        color = RoyalGold
                                    )
                                }
                            }
                        }

                        Text(
                            text = "Hablamos Español 2027",
                            style = MaterialTheme.typography.headlineSmall,
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = "140 قاعدة نحوية من A1 إلى C2 مع شروحات بالعربية الفصحى، وأمثلة مترجمة، واختبارات متدرجة ومفردات محفوظة محلياً.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = Color.White.copy(alpha = 0.88f)
                        )

                        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = "التقدم العام",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = RoyalGoldSoft
                                )
                                Text(
                                    text = "${progress.completedLessons} / ${progress.totalLessons} (${progress.completionPercent}%)",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = RoyalGold
                                )
                            }
                            LinearProgressIndicator(
                                progress = {
                                    if (progress.totalLessons == 0) 0f
                                    else progress.completedLessons.toFloat() / progress.totalLessons.toFloat()
                                },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(8.dp)
                                    .clip(RoundedCornerShape(8.dp)),
                                color = RoyalGold,
                                trackColor = Color.White.copy(alpha = 0.2f)
                            )
                        }
                    }
                }
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                MetricMiniCard(
                    title = "النقاط",
                    value = "${progress.totalXp} XP",
                    icon = Icons.Rounded.EmojiEvents,
                    tint = RoyalGold,
                    modifier = Modifier.weight(1f)
                )
                MetricMiniCard(
                    title = "الالتزام اليومي",
                    value = "${progress.streakDays} يوم",
                    icon = Icons.Rounded.LocalFireDepartment,
                    tint = Color(0xFFD97706),
                    modifier = Modifier.weight(1f)
                )
                MetricMiniCard(
                    title = "الدقة",
                    value = "${progress.accuracyPercent}%",
                    icon = Icons.Rounded.AutoAwesome,
                    tint = RoyalEmerald,
                    modifier = Modifier.weight(1f)
                )
            }
        }

        if (nextLesson != null) {
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = "أكمل من حيث توقفت",
                                style = MaterialTheme.typography.labelMedium,
                                color = RoyalEmerald
                            )
                            LevelBadge(level = nextLesson.level)
                        }
                        Text(
                            text = "${nextLesson.orderIndex}. ${nextLesson.titleAr}",
                            style = MaterialTheme.typography.titleMedium
                        )
                        Text(
                            text = nextLesson.titleEs,
                            style = MaterialTheme.typography.bodyMedium,
                            color = RoyalMuted
                        )
                        Button(
                            onClick = { onOpenLesson(nextLesson.id) },
                            colors = ButtonDefaults.buttonColors(containerColor = RoyalEmerald),
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Rounded.PlayArrow, contentDescription = null)
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("فتح الدرس الآن")
                        }
                    }
                }
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                QuickActionCard(
                    title = "جميع الدروس",
                    subtitle = "${progress.totalLessons} قاعدة نحوية",
                    icon = Icons.Rounded.MenuBook,
                    onClick = onOpenLessonsTab,
                    modifier = Modifier.weight(1f)
                )
                QuickActionCard(
                    title = "المفردات",
                    subtitle = "${progress.masteredVocab}/${progress.totalVocab} متقنة",
                    icon = Icons.Rounded.Translate,
                    onClick = onOpenVocabTab,
                    modifier = Modifier.weight(1f)
                )
            }
        }

        item {
            Text(
                text = "المستويات الأوروبية (A1–C2)",
                style = MaterialTheme.typography.titleMedium,
                modifier = Modifier.padding(top = 4.dp)
            )
        }

        val rows = progress.levelProgress.chunked(2)
        items(rows.size) { rowIndex ->
            val pair = rows[rowIndex]
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                pair.forEach { lp ->
                    val cefr = CefrLevel.entries.find { it.code == lp.level } ?: CefrLevel.A1
                    val ratio = if (lp.total == 0) 0f else lp.completed.toFloat() / lp.total.toFloat()
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                        modifier = Modifier
                            .weight(1f)
                            .clickable { onSelectLevel(cefr) }
                    ) {
                        Column(
                            modifier = Modifier.padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = lp.level,
                                    style = MaterialTheme.typography.titleLarge,
                                    color = RoyalEmerald
                                )
                                Text(
                                    text = "${lp.completed}/${lp.total}",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = RoyalMuted
                                )
                            }
                            Text(
                                text = cefr.labelAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = RoyalMuted
                            )
                            LinearProgressIndicator(
                                progress = { ratio },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(6.dp)
                                    .clip(RoundedCornerShape(6.dp)),
                                color = RoyalEmerald,
                                trackColor = Color(0xFFE7E2D6)
                            )
                        }
                    }
                }
                if (pair.size == 1) {
                    Spacer(modifier = Modifier.weight(1f))
                }
            }
        }
    }
}

@Composable
private fun MetricMiniCard(
    title: String,
    value: String,
    icon: ImageVector,
    tint: Color,
    modifier: Modifier = Modifier
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(22.dp))
            Text(value, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Text(title, style = MaterialTheme.typography.labelMedium, color = RoyalMuted)
        }
    }
}

@Composable
private fun QuickActionCard(
    title: String,
    subtitle: String,
    icon: ImageVector,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = RoyalGoldSoft.copy(alpha = 0.45f)),
        modifier = modifier.clickable(onClick = onClick)
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Icon(icon, contentDescription = null, tint = RoyalEmeraldDeep, modifier = Modifier.size(24.dp))
            Text(title, style = MaterialTheme.typography.titleMedium, color = RoyalEmeraldDeep)
            Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = RoyalMuted)
        }
    }
}
