package com.hablamos.learnspanish.ui.screens

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.RestartAlt
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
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
import com.hablamos.learnspanish.data.ProgressSnapshot
import com.hablamos.learnspanish.database.GrammarLessonEntity
import com.hablamos.learnspanish.database.VocabWordEntity
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun MyCenterScreen(
    progress: ProgressSnapshot,
    savedVocab: List<VocabWordEntity>,
    bookmarkedLessons: List<GrammarLessonEntity>,
    onBackHome: () -> Unit,
    onUpdateUserName: (String) -> Unit,
    onAddStudyMinutes: (Int) -> Unit,
    onSpeak: (String, Float) -> Unit,
    onOpenLesson: (String) -> Unit,
    onRemoveSavedVocab: (String) -> Unit,
    onResetProgress: () -> Unit
) {
    var showResetDialog by remember { mutableStateOf(false) }
    var showNameDialog by remember { mutableStateOf(false) }
    var nameDraft by remember(progress.userName) { mutableStateOf(progress.userName) }
    val goalRatio = if (progress.dailyGoalMinutes <= 0) 0f else
        (progress.dailyCompletedMinutes.toFloat() / progress.dailyGoalMinutes.toFloat()).coerceIn(0f, 1f)

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Profile Header
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(48.dp)
                                    .background(GoldPrimary, CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = "Z",
                                    style = MaterialTheme.typography.headlineMedium,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.ExtraBold
                                )
                            }
                            Spacer(Modifier.width(12.dp))
                            Column {
                                Text(
                                    text = "مركزي · ${progress.userName}",
                                    style = MaterialTheme.typography.titleLarge,
                                    color = Color.White,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.clickable { showNameDialog = true }
                                )
                                Text(
                                    text = "اضغط على الاسم للتعديل · تقدمك محفوظ محلياً",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = CreamBackground.copy(alpha = 0.85f)
                                )
                            }
                        }
                        BackToHomeButton(onClick = onBackHome)
                    }
                }
            }
        }

        // Core Stats Grid (Streak, XP, Learned Words, Saved)
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                CenterStatCard("أيام متواصلة", "${progress.streakDays}", Icons.Rounded.LocalFireDepartment, RubyRed, Modifier.weight(1f))
                CenterStatCard("نقاط XP", "${progress.totalXp} XP", Icons.Rounded.Star, GoldDark, Modifier.weight(1f))
            }
        }
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                CenterStatCard("مفردات متعلمة", "${progress.learnedWordsCount}", Icons.Rounded.Bookmark, DarkGreen, Modifier.weight(1f))
                CenterStatCard("دروس مكتملة", "${progress.completedLessons}/${progress.totalLessons}", Icons.Rounded.Timer, RoyalNavy, Modifier.weight(1f))
            }
        }

        // Daily Goal Progress Card
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text("هدف اليوم", style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                            Text(
                                "${progress.dailyCompletedMinutes}/${progress.dailyGoalMinutes} دقيقة",
                                style = MaterialTheme.typography.bodyMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        Button(
                            onClick = { onAddStudyMinutes(5) },
                            colors = ButtonDefaults.buttonColors(containerColor = DarkGreen, contentColor = GoldPrimary),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Rounded.Add, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("5 دقائق")
                        }
                    }
                    Spacer(Modifier.height(10.dp))
                    LinearProgressIndicator(
                        progress = { goalRatio },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(10.dp)
                            .clip(RoundedCornerShape(6.dp)),
                        color = GoldPrimary,
                        trackColor = CreamBackground
                    )
                }
            }
        }

        // Progress by CEFR level
        if (progress.byLevel.isNotEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(20.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("التقدم حسب مستوى CEFR", style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                        progress.byLevel.forEach { lp ->
                            Column {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(lp.level, fontWeight = FontWeight.Bold, color = DarkGreen)
                                    Text("${lp.completed} / ${lp.total}", style = MaterialTheme.typography.bodyMedium)
                                }
                                Spacer(Modifier.height(3.dp))
                                LinearProgressIndicator(
                                    progress = { lp.fraction },
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(6.dp)
                                        .clip(RoundedCornerShape(4.dp)),
                                    color = DarkGreen,
                                    trackColor = CreamBackground
                                )
                            }
                        }
                    }
                }
            }
        }

        // Saved Vocabulary
        item {
            Text(
                text = "المفردات المحفوظة (${savedVocab.size})",
                style = MaterialTheme.typography.titleLarge,
                color = DarkGreen
            )
        }
        if (savedVocab.isEmpty()) {
            item {
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = "لم تحفظ أي مفردة بعد. افتح قسم المفردات أو المكتبة واضغط أيقونة الحفظ لإضافتها هنا.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary,
                        modifier = Modifier.padding(16.dp)
                    )
                }
            }
        } else {
            items(savedVocab, key = { it.id }) { word ->
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                CefrBadge(level = word.level)
                                Spacer(Modifier.width(8.dp))
                                Text(word.spanish, style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                            }
                            Text(word.arabic, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        Row {
                            TextButton(onClick = { onSpeak(word.spanish, 0.9f) }) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen)
                            }
                            TextButton(onClick = { onRemoveSavedVocab(word.id) }) {
                                Text("إزالة", color = RubyRed)
                            }
                        }
                    }
                }
            }
        }

        // Bookmarked Grammar Lessons
        if (bookmarkedLessons.isNotEmpty()) {
            item {
                Text(
                    text = "الدروس المرجعية (${bookmarkedLessons.size})",
                    style = MaterialTheme.typography.titleLarge,
                    color = DarkGreen
                )
            }
            items(bookmarkedLessons, key = { it.id }) { ls ->
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenLesson(ls.id) }
                ) {
                    Row(
                        modifier = Modifier.padding(14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        CefrBadge(level = ls.level)
                        Spacer(Modifier.width(10.dp))
                        Column {
                            Text(ls.titleAr, style = MaterialTheme.typography.titleMedium, color = DarkGreen)
                            Text(ls.titleEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                    }
                }
            }
        }

        // Reset progress
        item {
            OutlinedButton(
                onClick = { showResetDialog = true },
                border = BorderStroke(1.dp, RubyRed),
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Icon(Icons.Rounded.RestartAlt, contentDescription = null, tint = RubyRed)
                Spacer(Modifier.width(6.dp))
                Text("إعادة ضبط التقدم المحلي", color = RubyRed, fontWeight = FontWeight.Bold)
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }

    if (showNameDialog) {
        AlertDialog(
            onDismissRequest = { showNameDialog = false },
            title = { Text("تعديل اسمك", color = DarkGreen, fontWeight = FontWeight.Bold) },
            text = {
                androidx.compose.material3.OutlinedTextField(
                    value = nameDraft,
                    onValueChange = { nameDraft = it },
                    singleLine = true,
                    placeholder = { Text("أدخل اسمك...") }
                )
            },
            confirmButton = {
                TextButton(
                    onClick = {
                        onUpdateUserName(nameDraft)
                        showNameDialog = false
                    }
                ) { Text("حفظ", color = DarkGreen, fontWeight = FontWeight.Bold) }
            },
            dismissButton = {
                TextButton(onClick = { showNameDialog = false }) { Text("إلغاء") }
            }
        )
    }

    if (showResetDialog) {
        AlertDialog(
            onDismissRequest = { showResetDialog = false },
            title = { Text("إعادة ضبط التقدم") },
            text = { Text("هل تريد تصفير جميع النقاط (0 XP) والأيام المتواصلة (0) والمفردات المتعلمة والمحفوظة؟") },
            confirmButton = {
                TextButton(
                    onClick = {
                        onResetProgress()
                        showResetDialog = false
                    }
                ) { Text("تأكيد", color = RubyRed, fontWeight = FontWeight.Bold) }
            },
            dismissButton = {
                TextButton(onClick = { showResetDialog = false }) { Text("إلغاء", color = DarkGreen) }
            }
        )
    }
}

@Composable
private fun CenterStatCard(
    label: String,
    value: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    tint: Color,
    modifier: Modifier = Modifier
) {
    Card(
        shape = RoundedCornerShape(18.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        modifier = modifier
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(22.dp))
            Spacer(Modifier.height(6.dp))
            Text(value, style = MaterialTheme.typography.titleLarge, color = DarkGreen, fontWeight = FontWeight.ExtraBold)
            Text(label, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
        }
    }
}
