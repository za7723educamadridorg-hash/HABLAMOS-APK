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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AutoStories
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.VolumeUp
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
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.AcademyContentLoader
import org.facilespanol.academy2027.data.CefrAcademyLesson
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.NavyDeep
import org.facilespanol.academy2027.ui.theme.NavyLight
import org.facilespanol.academy2027.ui.theme.NavyMid
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.TurquoiseAccent

@Composable
fun AcademyLessonsScreen(
    initialLevel: String,
    completedLessonIds: Set<String>,
    onSpeak: (String, Float) -> Unit,
    onStartLessonQuiz: (CefrAcademyLesson) -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var allLessons by remember { mutableStateOf<List<CefrAcademyLesson>>(emptyList()) }
    var selectedLevel by remember(initialLevel) { mutableStateOf(initialLevel.ifBlank { "ALL" }) }
    var activeLesson by remember { mutableStateOf<CefrAcademyLesson?>(null) }
    var revealedGuidedIds by remember { mutableStateOf<Set<Int>>(emptySet()) }
    var loading by remember { mutableStateOf(true) }

    LaunchedEffect(Unit) {
        allLessons = AcademyContentLoader.loadCefrLessons(context)
        loading = false
    }

    if (loading) {
        Column(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            CircularProgressIndicator(color = GoldPrimary)
        }
        return
    }

    val current = activeLesson
    if (current != null) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    IconButton(onClick = { activeLesson = null; revealedGuidedIds = emptySet() }) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = NavyDeep)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(current.titleAr, style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text("${current.level} · ${current.titleEs}", style = MaterialTheme.typography.labelMedium, color = GoldDark)
                    }
                }
            }

            // Objective + Subject
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = GoldSoft),
                    border = BorderStroke(1.dp, GoldPrimary),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text("الهدف التعليمي · ${current.subjectArea}", style = MaterialTheme.typography.labelLarge, color = GoldDark, fontWeight = FontWeight.ExtraBold)
                        Text(current.objectiveAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                    }
                }
            }

            // Detailed Arabic Explanation
            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("الشرح التفصيلي:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text(current.explanationAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                    }
                }
            }

            // Original Examples
            item {
                Text("أمثلة إسبانية أصلية وترجمتها:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
            }
            items(current.examples) { ex ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text(ex.es, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                            }
                            Text(ex.ar, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        IconButton(onClick = { onSpeak(ex.es, 0.9f) }) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = "Listen", tint = NavyDeep)
                        }
                    }
                }
            }

            // Vocabulary in Context
            item {
                Text("مفردات الدرس في السياق:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
            }
            items(current.vocabulary) { v ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text("${v.es}  /${v.phonetic}/", style = MaterialTheme.typography.titleSmall, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                            }
                            IconButton(onClick = { onSpeak(v.es, 0.9f) }, modifier = Modifier.size(28.dp)) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = TurquoiseAccent, modifier = Modifier.size(18.dp))
                            }
                        }
                        Text(v.ar, style = MaterialTheme.typography.bodyMedium, color = GoldDark, fontWeight = FontWeight.Bold)
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(v.contextEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                    }
                }
            }

            // Practical Dialogue
            item {
                Text("حوار تطبيقي:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
            }
            item {
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        current.dialogue.forEach { line ->
                            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(line.speaker, style = MaterialTheme.typography.labelLarge, color = TurquoiseAccent, fontWeight = FontWeight.Bold)
                                    IconButton(onClick = { onSpeak(line.es, 0.92f) }, modifier = Modifier.size(26.dp)) {
                                        Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = NavyDeep, modifier = Modifier.size(16.dp))
                                    }
                                }
                                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                    Text(line.es, style = MaterialTheme.typography.bodyMedium, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                                }
                                Text(line.ar, style = MaterialTheme.typography.bodySmall, color = TextSecondary)
                            }
                        }
                    }
                }
            }

            // Guided Exercises
            if (current.guidedExercises.isNotEmpty()) {
                item {
                    Text("تمارين موجّهة مع تلميح:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                }
                current.guidedExercises.forEachIndexed { idx, ge ->
                    item(key = "ge_${current.id}_$idx") {
                        val revealed = idx in revealedGuidedIds
                        Card(
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            border = BorderStroke(1.dp, CreamBorder),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                                Text(ge.promptAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                                Text("تلميح: ${ge.hintAr}", style = MaterialTheme.typography.bodySmall, color = TurquoiseAccent)
                                if (revealed) {
                                    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                        Text(
                                            text = "✓ ${ge.answerEs}",
                                            color = GoldDark,
                                            fontWeight = FontWeight.ExtraBold,
                                            modifier = Modifier.fillMaxWidth().background(GoldSoft, RoundedCornerShape(8.dp)).padding(8.dp)
                                        )
                                    }
                                } else {
                                    OutlinedButton(
                                        onClick = { revealedGuidedIds = revealedGuidedIds + idx },
                                        border = BorderStroke(1.dp, NavyDeep),
                                        shape = RoundedCornerShape(10.dp)
                                    ) {
                                        Text("إظهار الإجابة النموذجية", color = NavyDeep, fontWeight = FontWeight.Bold)
                                    }
                                }
                            }
                        }
                    }
                }
            }

            // Assessment CTA
            item {
                Button(
                    onClick = { onStartLessonQuiz(current) },
                    colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth().height(52.dp)
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null)
                    Spacer(Modifier.size(8.dp))
                    Text("تقييم فهم الدرس (عتبة النجاح 70%)", fontWeight = FontWeight.ExtraBold)
                }
            }
        }
        return
    }

    val levels = listOf("ALL", "A1", "A2", "B1", "B2", "C1", "C2", "MASTER")
    val filtered = remember(allLessons, selectedLevel) {
        if (selectedLevel == "ALL") allLessons else allLessons.filter { it.level.equals(selectedLevel, ignoreCase = true) }
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize().background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = NavyDeep),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(NavyDeep, NavyMid, NavyLight)))
                        .padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        IconButton(onClick = onBack, modifier = Modifier.size(32.dp)) {
                            Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = GoldBright)
                        }
                        Text("الأكاديمية الأصلية (A1 → C2+)", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                    }
                    Text("دروس أصلية مكتوبة خصيصاً لـ Hablamos Fácil بجميع العناصر الـ 11 لكل درس، بما في ذلك المستويات C1 و C2 وساحة الإتقان.", style = MaterialTheme.typography.bodyMedium, color = Color.White.copy(alpha = 0.88f))
                }
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                levels.forEach { lvl ->
                    val active = selectedLevel == lvl
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (active) NavyDeep else Color.White,
                        border = BorderStroke(1.dp, if (active) GoldPrimary else CreamBorder),
                        modifier = Modifier.clickable { selectedLevel = lvl }
                    ) {
                        Text(
                            text = when (lvl) {
                                "ALL" -> "الكل"
                                "MASTER" -> "إتقان+"
                                else -> lvl
                            },
                            color = if (active) GoldBright else NavyDeep,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp)
                        )
                    }
                }
            }
        }

        items(filtered, key = { it.id }) { ls ->
            val done = ls.id in completedLessonIds
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (done) GoldPrimary else CreamBorder),
                modifier = Modifier.fillMaxWidth().clickable { activeLesson = ls }
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (done) GoldSoft else CreamSurfaceMuted,
                        modifier = Modifier.size(46.dp)
                    ) {
                        Icon(
                            imageVector = if (done) Icons.Rounded.CheckCircle else Icons.Rounded.AutoStories,
                            contentDescription = null,
                            tint = if (done) GoldDark else NavyDeep,
                            modifier = Modifier.padding(11.dp)
                        )
                    }
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text(ls.titleAr, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        Text(ls.titleEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            CefrBadge(level = if (ls.level == "MASTER") "C2+" else ls.level)
                            Text(ls.subjectArea, style = MaterialTheme.typography.labelSmall, color = TurquoiseAccent)
                        }
                    }
                }
            }
        }
        item { Spacer(Modifier.height(10.dp)) }
    }
}
