package org.facilespanol.academy2027.ui.screens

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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.EditNote
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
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
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.AcademyContentLoader
import org.facilespanol.academy2027.data.WritingEvaluationResult
import org.facilespanol.academy2027.data.WritingEvaluator
import org.facilespanol.academy2027.data.WritingPromptItem
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.MutedGreen
import org.facilespanol.academy2027.ui.theme.NavyDeep
import org.facilespanol.academy2027.ui.theme.NavyLight
import org.facilespanol.academy2027.ui.theme.NavyMid
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.RubyRedSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary
import org.facilespanol.academy2027.ui.theme.TurquoiseAccent

@Composable
fun WritingWorkshopScreen(
    completedWritingIds: Set<String>,
    onMarkCompleted: (promptId: String, level: String) -> Unit,
    onSpeak: (String, Float) -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var prompts by remember { mutableStateOf<List<WritingPromptItem>>(emptyList()) }
    var activePrompt by remember { mutableStateOf<WritingPromptItem?>(null) }
    var userText by remember { mutableStateOf("") }
    var result by remember { mutableStateOf<WritingEvaluationResult?>(null) }
    var showModel by remember { mutableStateOf(false) }
    var loading by remember { mutableStateOf(true) }

    LaunchedEffect(Unit) {
        prompts = AcademyContentLoader.loadWritingPrompts(context)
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

    val current = activePrompt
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
                    IconButton(onClick = { activePrompt = null; userText = ""; result = null; showModel = false }) {
                        Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = NavyDeep)
                    }
                    Column(modifier = Modifier.weight(1f)) {
                        Text(current.titleAr, style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text("${current.level} · ${current.categoryAr} · الحد المقترح ${current.minWords} كلمة", style = MaterialTheme.typography.labelMedium, color = GoldDark)
                    }
                }
            }

            item {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(current.instructionAr, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                        Text(
                            text = "كلمات/روابط مقترحة: ${current.targetKeywords.joinToString(" · ")}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TurquoiseAccent,
                            fontWeight = FontWeight.Bold
                        )
                        Text(current.notesAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                }
            }

            item {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                    OutlinedTextField(
                        value = userText,
                        onValueChange = { userText = it },
                        label = { Text("Escribe tu texto en español aquí...") },
                        minLines = 5,
                        maxLines = 10,
                        shape = RoundedCornerShape(16.dp),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedContainerColor = Color.White,
                            unfocusedContainerColor = Color.White,
                            focusedBorderColor = NavyDeep,
                            unfocusedBorderColor = CreamBorder
                        ),
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }

            item {
                Button(
                    onClick = {
                        val eval = WritingEvaluator.evaluate(current, userText)
                        result = eval
                        if (eval.wordCount >= 5 && eval.overallScore >= 60) {
                            onMarkCompleted(current.id, current.level)
                        }
                    },
                    enabled = userText.trim().isNotEmpty(),
                    colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth().height(50.dp)
                ) {
                    Icon(Icons.Rounded.AutoAwesome, contentDescription = null)
                    Spacer(Modifier.size(8.dp))
                    Text("تقييم الكتابة وعرض التصحيح المشروح", fontWeight = FontWeight.ExtraBold)
                }
            }

            val eval = result
            if (eval != null) {
                item {
                    Card(
                        shape = RoundedCornerShape(20.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        border = BorderStroke(1.5.dp, if (eval.overallScore >= 70) GoldPrimary else RubyRed.copy(alpha = 0.5f)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text("النتيجة التحليلية الشاملة", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                                Surface(shape = RoundedCornerShape(10.dp), color = if (eval.overallScore >= 70) GoldSoft else RubyRedSoft) {
                                    Text(
                                        text = "${eval.overallScore}%",
                                        color = if (eval.overallScore >= 70) GoldDark else RubyRed,
                                        fontWeight = FontWeight.ExtraBold,
                                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                                    )
                                }
                            }
                            Text(eval.summaryAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                            RubricBar("القواعد النحوية", eval.grammarScore)
                            RubricBar("المفردات والروابط", eval.vocabularyScore)
                            RubricBar("الإملاء واللكنات", eval.spellingScore)
                            RubricBar("التماسك النصي", eval.coherenceScore)
                            RubricBar("بنية الجمل والترقيم", eval.structureScore)
                            RubricBar("ملاءمة المستوى ${current.level}", eval.cefrSuitabilityScore)
                        }
                    }
                }

                // Side-by-side Original vs Corrected
                item {
                    Card(
                        shape = RoundedCornerShape(20.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        border = BorderStroke(1.dp, CreamBorder),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                            Text("مقارنة النص الأصلي بالنص المصحح", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                    Column(
                                        modifier = Modifier.fillMaxWidth().background(CreamSurfaceMuted, RoundedCornerShape(12.dp)).padding(12.dp)
                                    ) {
                                        Text("Original:", style = MaterialTheme.typography.labelMedium, color = TextSecondary, fontWeight = FontWeight.Bold)
                                        Text(eval.originalText, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                                    }
                                    Column(
                                        modifier = Modifier.fillMaxWidth().background(Color(0xFFE6F4EE), RoundedCornerShape(12.dp)).padding(12.dp)
                                    ) {
                                        Text("Versión corregida:", style = MaterialTheme.typography.labelMedium, color = MutedGreen, fontWeight = FontWeight.Bold)
                                        Text(eval.correctedText, style = MaterialTheme.typography.bodyLarge, color = NavyDeep, fontWeight = FontWeight.SemiBold)
                                    }
                                }
                            }
                            if (eval.corrections.isEmpty()) {
                                Text("لم يُرصد أي خطأ آلي شائع في القواعد أو الإملاء أو الترقيم.", style = MaterialTheme.typography.bodyMedium, color = MutedGreen)
                            } else {
                                Text("شرح أبرز التصحيحات (${eval.corrections.size}):", style = MaterialTheme.typography.labelLarge, color = NavyDeep, fontWeight = FontWeight.Bold)
                                eval.corrections.forEach { corr ->
                                    Column(
                                        modifier = Modifier.fillMaxWidth().background(GoldSoft.copy(alpha = 0.45f), RoundedCornerShape(10.dp)).padding(10.dp),
                                        verticalArrangement = Arrangement.spacedBy(3.dp)
                                    ) {
                                        Text("${corr.categoryAr}: «${corr.originalFragment}» ← «${corr.suggestedFragment}»", style = MaterialTheme.typography.labelMedium, color = GoldDark, fontWeight = FontWeight.Bold)
                                        Text(corr.explanationAr, style = MaterialTheme.typography.bodyMedium, color = NavyDeep)
                                    }
                                }
                            }
                        }
                    }
                }
            }

            item {
                OutlinedButton(
                    onClick = { showModel = !showModel },
                    border = BorderStroke(1.dp, NavyDeep),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(if (showModel) "إخفاء النموذج المقترح" else "عرض نموذج إسباني للاستئناس", color = NavyDeep, fontWeight = FontWeight.Bold)
                }
            }

            if (showModel) {
                item {
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = GoldSoft.copy(alpha = 0.55f)),
                        border = BorderStroke(1.dp, GoldPrimary),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text("نموذج مقترح (${current.level})", style = MaterialTheme.typography.labelLarge, color = GoldDark, fontWeight = FontWeight.Bold)
                                IconButton(onClick = { onSpeak(current.modelEs, 0.9f) }) {
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = "Listen", tint = NavyDeep)
                                }
                            }
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text(current.modelEs, style = MaterialTheme.typography.bodyLarge, color = NavyDeep)
                            }
                        }
                    }
                }
            }
        }
        return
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
                        Text("Taller de Escritura", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                    }
                    Text("ورشة الكتابة والتحرير المشروح (A1–C2)", style = MaterialTheme.typography.titleMedium, color = Color.White, fontWeight = FontWeight.Bold)
                    Text("اكتب جملك ورسائلك ومقالاتك مع مقارنة الأصل بالتصحيح وشرح كل تعديل مهمةً تلو أخرى.", style = MaterialTheme.typography.bodyMedium, color = Color.White.copy(alpha = 0.85f))
                }
            }
        }

        items(prompts, key = { it.id }) { p ->
            val done = p.id in completedWritingIds
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (done) GoldPrimary else CreamBorder),
                modifier = Modifier.fillMaxWidth().clickable { activePrompt = p }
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
                            imageVector = if (done) Icons.Rounded.CheckCircle else Icons.Rounded.EditNote,
                            contentDescription = null,
                            tint = if (done) GoldDark else NavyDeep,
                            modifier = Modifier.padding(11.dp)
                        )
                    }
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                        Text(p.titleAr, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        Text(p.titleEs, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            CefrBadge(level = p.level)
                            Text("${p.categoryAr} · ${p.minWords}+ كلمة", style = MaterialTheme.typography.labelSmall, color = TurquoiseAccent)
                        }
                    }
                }
            }
        }
        item { Spacer(Modifier.height(10.dp)) }
    }
}

@Composable
private fun RubricBar(label: String, score: Int) {
    val ratio = (score / 100f).coerceIn(0f, 1f)
    Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            Text(label, style = MaterialTheme.typography.labelMedium, color = NavyDeep)
            Text("$score%", style = MaterialTheme.typography.labelMedium, color = GoldDark, fontWeight = FontWeight.Bold)
        }
        LinearProgressIndicator(
            progress = { ratio },
            color = if (score >= 70) TurquoiseAccent else GoldPrimary,
            trackColor = CreamSurfaceMuted,
            modifier = Modifier.fillMaxWidth().height(7.dp).clip(RoundedCornerShape(4.dp))
        )
    }
}
