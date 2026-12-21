package com.hablamos.app.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.RestartAlt
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.data.CefrLevel
import com.hablamos.app.data.ProgressSnapshot
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalError
import com.hablamos.app.ui.theme.RoyalMuted

@Composable
fun ProgressScreen(
    progress: ProgressSnapshot,
    onResetProgress: () -> Unit
) {
    var showConfirmReset by remember { mutableStateOf(false) }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Text(
                        text = "ملخص الإنجاز المحلي (Room Database)",
                        style = MaterialTheme.typography.titleMedium,
                        color = RoyalEmerald
                    )
                    StatRow("الدروس المكتملة", "${progress.completedLessons} / ${progress.totalLessons}")
                    StatRow("الدروس المحفوظة", "${progress.bookmarkedLessons}")
                    StatRow("المفردات المتقنة", "${progress.masteredVocab} / ${progress.totalVocab}")
                    StatRow("عدد محاولات الاختبار", "${progress.totalQuizAttempts}")
                    StatRow("دقة الإجابات", "${progress.accuracyPercent}%")
                    StatRow("مجموع النقاط", "${progress.totalXp} XP")
                    StatRow("أيام الالتزام", "${progress.streakDays} يوم")
                }
            }
        }

        item {
            Text(
                text = "التقدم حسب المستوى الأوروبي",
                style = MaterialTheme.typography.titleMedium,
                modifier = Modifier.padding(top = 4.dp)
            )
        }

        items(progress.levelProgress) { lp ->
            val cefr = CefrLevel.entries.find { it.code == lp.level } ?: CefrLevel.A1
            val ratio = if (lp.total == 0) 0f else lp.completed.toFloat() / lp.total.toFloat()
            val percent = (ratio * 100).toInt()
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            LevelBadge(level = lp.level)
                            Text(text = cefr.labelAr, style = MaterialTheme.typography.titleMedium)
                        }
                        Text(
                            text = "${lp.completed}/${lp.total} ($percent%)",
                            style = MaterialTheme.typography.labelMedium,
                            color = RoyalMuted
                        )
                    }
                    LinearProgressIndicator(
                        progress = { ratio },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp)
                            .clip(RoundedCornerShape(8.dp)),
                        color = RoyalEmerald,
                        trackColor = Color(0xFFE7E2D6)
                    )
                }
            }
        }

        item {
            OutlinedButton(
                onClick = { showConfirmReset = true },
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp)
            ) {
                Icon(Icons.Rounded.RestartAlt, contentDescription = null, tint = RoyalError)
                Spacer(modifier = Modifier.width(6.dp))
                Text("إعادة تعيين التقدم المحلي", color = RoyalError)
            }
        }
    }

    if (showConfirmReset) {
        AlertDialog(
            onDismissRequest = { showConfirmReset = false },
            title = { Text("تأكيد إعادة التعيين") },
            text = { Text("سيتم حذف جميع نتائج الاختبارات وحالة الدروس المكتملة والمفردات المتقنة من قاعدة البيانات المحلية.") },
            confirmButton = {
                TextButton(onClick = {
                    onResetProgress()
                    showConfirmReset = false
                }) {
                    Text("إعادة تعيين", color = RoyalError)
                }
            },
            dismissButton = {
                TextButton(onClick = { showConfirmReset = false }) {
                    Text("إلغاء")
                }
            }
        )
    }
}

@Composable
private fun StatRow(label: String, value: String) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(text = label, style = MaterialTheme.typography.bodyLarge, color = RoyalMuted)
        Text(text = value, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
    }
}
