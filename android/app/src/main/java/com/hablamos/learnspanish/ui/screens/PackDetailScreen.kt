package com.hablamos.learnspanish.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import com.hablamos.learnspanish.data.PackItem
import com.hablamos.learnspanish.data.PackLessonItem
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.CreamSurfaceMuted
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun PackDetailScreen(
    pack: PackItem?,
    onBack: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onMarkCompleted: (String, String) -> Unit,
    onStartQuiz: (String, PackLessonItem) -> Unit
) {
    if (pack == null) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("الباقة غير موجودة", style = MaterialTheme.typography.titleLarge)
            Spacer(Modifier.height(12.dp))
            BackToHomeButton(onClick = onBack, label = "الباقات")
        }
        return
    }

    var expandedId by remember { mutableStateOf(pack.lessons.firstOrNull()?.id ?: "") }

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
                colors = CardDefaults.cardColors(containerColor = RoyalNavy),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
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
                                text = pack.titleEs,
                                style = MaterialTheme.typography.headlineMedium,
                                color = GoldPrimary,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = pack.titleAr,
                                style = MaterialTheme.typography.titleMedium,
                                color = Color.White
                            )
                        }
                        BackToHomeButton(onClick = onBack, label = "الباقات")
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = "${pack.completedCount}/${pack.lessonCount} درس مكتمل · ${pack.cefrRange}",
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldSoft
                    )
                }
            }
        }

        items(pack.lessons, key = { it.id }) { lesson ->
            val isExpanded = expandedId == lesson.id
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(
                    1.dp,
                    if (lesson.isCompleted) DarkGreen.copy(alpha = 0.5f)
                    else if (isExpanded) RoyalNavy.copy(alpha = 0.55f)
                    else CreamBorder
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { expandedId = if (isExpanded) "" else lesson.id },
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                CefrBadge(level = lesson.level)
                                Spacer(Modifier.width(8.dp))
                                if (lesson.isCompleted) {
                                    Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                                    Spacer(Modifier.width(4.dp))
                                }
                                Text(
                                    text = lesson.unitTitleAr,
                                    style = MaterialTheme.typography.labelMedium,
                                    color = TextSecondary,
                                    maxLines = 1
                                )
                            }
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = lesson.titleAr,
                                style = MaterialTheme.typography.titleMedium,
                                color = DarkGreen,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = lesson.titleEs,
                                style = MaterialTheme.typography.bodyMedium,
                                color = RoyalNavy
                            )
                        }
                        Icon(
                            imageVector = if (isExpanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                            contentDescription = null,
                            tint = DarkGreen
                        )
                    }

                    AnimatedVisibility(visible = isExpanded) {
                        Column(
                            modifier = Modifier.padding(top = 12.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Text(
                                text = lesson.explanationAr,
                                style = MaterialTheme.typography.bodyLarge,
                                color = DarkGreen
                            )

                            if (lesson.tipAr.isNotBlank()) {
                                Card(
                                    shape = RoundedCornerShape(12.dp),
                                    colors = CardDefaults.cardColors(containerColor = GoldSoft),
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Text(
                                        text = "نصيحة: ${lesson.tipAr}",
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = DarkGreen,
                                        fontWeight = FontWeight.Medium,
                                        modifier = Modifier.padding(10.dp)
                                    )
                                }
                            }

                            if (lesson.examples.isNotEmpty()) {
                                Text("أمثلة حوارية:", style = MaterialTheme.typography.labelLarge, color = RoyalNavy)
                                lesson.examples.forEach { ex ->
                                    Card(
                                        shape = RoundedCornerShape(12.dp),
                                        colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                                        modifier = Modifier.fillMaxWidth()
                                    ) {
                                        Row(
                                            modifier = Modifier.padding(10.dp),
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Column(modifier = Modifier.weight(1f)) {
                                                val prefix = if (ex.speaker.isNotBlank()) "${ex.speaker}: " else ""
                                                Text(
                                                    text = prefix + ex.es,
                                                    style = MaterialTheme.typography.bodyLarge,
                                                    color = DarkGreen,
                                                    fontWeight = FontWeight.SemiBold
                                                )
                                                Text(ex.ar, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                                            }
                                            OutlinedButton(
                                                onClick = { onSpeak(ex.es, 0.95f) },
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

                            if (lesson.vocabulary.isNotEmpty()) {
                                Text("مفردات الدرس:", style = MaterialTheme.typography.labelLarge, color = RoyalNavy)
                                lesson.vocabulary.forEach { v ->
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .background(CreamBackground, RoundedCornerShape(10.dp))
                                            .padding(horizontal = 10.dp, vertical = 8.dp),
                                        horizontalArrangement = Arrangement.SpaceBetween,
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Column(modifier = Modifier.weight(1f)) {
                                            Text("${v.es} — ${v.ar}", style = MaterialTheme.typography.bodyMedium, color = DarkGreen, fontWeight = FontWeight.SemiBold)
                                            if (v.usageAr.isNotBlank()) {
                                                Text(v.usageAr, style = MaterialTheme.typography.labelMedium, color = TextSecondary)
                                            }
                                        }
                                        Icon(
                                            imageVector = Icons.Rounded.VolumeUp,
                                            contentDescription = null,
                                            tint = GoldDark,
                                            modifier = Modifier
                                                .size(20.dp)
                                                .clickable { onSpeak(v.es, 0.9f) }
                                        )
                                    }
                                }
                            }

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                OutlinedButton(
                                    onClick = { onMarkCompleted(pack.id, lesson.id) },
                                    border = BorderStroke(1.dp, DarkGreen),
                                    shape = RoundedCornerShape(12.dp),
                                    modifier = Modifier.weight(1f)
                                ) {
                                    Text(if (lesson.isCompleted) "مكتمل" else "إتمام الدرس", color = DarkGreen)
                                }
                                if (lesson.quiz.isNotEmpty()) {
                                    Button(
                                        onClick = { onStartQuiz(pack.id, lesson) },
                                        colors = ButtonDefaults.buttonColors(
                                            containerColor = RoyalNavy,
                                            contentColor = GoldPrimary
                                        ),
                                        shape = RoundedCornerShape(12.dp),
                                        modifier = Modifier.weight(1f)
                                    ) {
                                        Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(16.dp))
                                        Spacer(Modifier.width(4.dp))
                                        Text("اختبار (${lesson.quiz.size})")
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
