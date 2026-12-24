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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.rounded.Assessment
import androidx.compose.material.icons.rounded.EmojiEvents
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
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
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
import org.facilespanol.academy2027.data.PlacementQuestion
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
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.RubyRedSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun PlacementTestScreen(
    previousLevel: String,
    previousScore: Int,
    onSaveResult: (recommendedLevel: String, percentScore: Int, weakSkills: Set<String>) -> Unit,
    onOpenAcademyMap: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var bank by remember { mutableStateOf<List<PlacementQuestion>>(emptyList()) }
    var loading by remember { mutableStateOf(true) }
    var started by remember { mutableStateOf(false) }
    var currentIndex by remember { mutableIntStateOf(0) }
    var selectedOption by remember { mutableIntStateOf(-1) }
    var finished by remember { mutableStateOf(false) }

    val answersCorrect = remember { mutableStateMapOf<String, Boolean>() }
    val perLevelCorrect = remember { mutableStateMapOf<String, Int>() }
    val perLevelTotal = remember { mutableStateMapOf<String, Int>() }
    val missedItems = remember { mutableStateMapOf<String, PlacementQuestion>() }

    LaunchedEffect(Unit) {
        bank = AcademyContentLoader.loadPlacementBank(context)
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

    if (!started) {
        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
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
                            .padding(20.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            IconButton(onClick = onBack, modifier = Modifier.size(32.dp)) {
                                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = GoldBright)
                            }
                            Text("اختبار تحديد المستوى الفعلي", style = MaterialTheme.typography.titleLarge, color = GoldBright, fontWeight = FontWeight.ExtraBold)
                        }
                        Text(
                            text = "يقيّم هذا الاختبار قدراتك الحقيقية في الإسبانية عبر 24 سؤالاً متدرجاً (4 لكل مستوى من A1 إلى C2) بدلاً من الاعتماد فقط على الاختيار اليدوي.",
                            style = MaterialTheme.typography.bodyLarge,
                            color = Color.White.copy(alpha = 0.9f)
                        )
                    }
                }
            }

            if (previousLevel.isNotBlank() && previousScore >= 0) {
                item {
                    Card(
                        shape = RoundedCornerShape(18.dp),
                        colors = CardDefaults.cardColors(containerColor = GoldSoft),
                        border = BorderStroke(1.dp, GoldPrimary),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                            Text("آخر نتيجة مسجلة:", style = MaterialTheme.typography.labelLarge, color = GoldDark, fontWeight = FontWeight.Bold)
                            Text("المستوى الموصى به: $previousLevel · النتيجة: $previousScore%", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        }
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
                    Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("ما الذي يقيسه الاختبار؟", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        Text("• A1: التحيات والأدوات والمضارع البسيط", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("• A2: الماضي، Por/Para، والمقارنة", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("• B1: السرد في الماضي والصيغة التمنية", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("• B2: الروابط المنطقية ونفي الرأي", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("• C1: الأسلوب الأكاديمي والشرط الماضي", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        Text("• C2: التلازمات اللفظية والتماسك البلاغي", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                }
            }

            item {
                Button(
                    onClick = {
                        answersCorrect.clear()
                        perLevelCorrect.clear()
                        perLevelTotal.clear()
                        missedItems.clear()
                        currentIndex = 0
                        selectedOption = -1
                        finished = false
                        started = true
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth().height(52.dp)
                ) {
                    Icon(Icons.Rounded.Assessment, contentDescription = null)
                    Spacer(Modifier.size(8.dp))
                    Text("بدء اختبار تحديد المستوى (${bank.size} سؤالاً)", fontWeight = FontWeight.ExtraBold)
                }
            }
        }
        return
    }

    if (finished) {
        val totalCorrect = answersCorrect.values.count { it }
        val pct = if (bank.isEmpty()) 0 else ((totalCorrect.toFloat() / bank.size) * 100f).toInt()
        val recommended = computeRecommendedLevel(perLevelCorrect, perLevelTotal)
        val weakSkills = missedItems.values.map { "${it.level}: ${it.skill}" }.toSet()

        LazyColumn(
            modifier = Modifier.fillMaxSize().background(CreamBackground),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(2.dp, GoldPrimary),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(22.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(Icons.Rounded.EmojiEvents, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(54.dp))
                        Text("نتيجة تحديد المستوى الفعلي", style = MaterialTheme.typography.titleLarge, color = NavyDeep, fontWeight = FontWeight.ExtraBold)
                        Text(recommended, style = MaterialTheme.typography.headlineLarge, color = GoldDark, fontWeight = FontWeight.ExtraBold)
                        Text("$totalCorrect / ${bank.size} ($pct%)", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        Text("تم حفظ المستوى الموصى به في ملفك الشخصي. يمكنك استكشاف جميع المستويات في خارطة الأكاديمية.", style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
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
                        Text("تفصيل الأداء حسب كل مستوى CEFR:", style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                        listOf("A1", "A2", "B1", "B2", "C1", "C2").forEach { lvl ->
                            val ok = perLevelCorrect[lvl] ?: 0
                            val tot = perLevelTotal[lvl] ?: 0
                            val ratio = if (tot == 0) 0f else ok.toFloat() / tot.toFloat()
                            Column(verticalArrangement = Arrangement.spacedBy(3.dp)) {
                                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                    Text(lvl, fontWeight = FontWeight.Bold, color = NavyDeep)
                                    Text("$ok / $tot", color = GoldDark, fontWeight = FontWeight.Bold)
                                }
                                LinearProgressIndicator(
                                    progress = { ratio },
                                    color = if (ratio >= 0.7f) GoldPrimary else NavyLight,
                                    trackColor = CreamSurfaceMuted,
                                    modifier = Modifier.fillMaxWidth().height(7.dp).clip(RoundedCornerShape(4.dp))
                                )
                            }
                        }
                    }
                }
            }

            if (missedItems.isNotEmpty()) {
                item {
                    Text("المهارات التي يُوصى بمراجعتها (${missedItems.size}):", style = MaterialTheme.typography.titleMedium, color = RubyRed, fontWeight = FontWeight.Bold)
                }
                missedItems.values.forEach { mq ->
                    item(key = "pm_${mq.id}") {
                        Card(
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = RubyRedSoft),
                            border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.4f)),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                                Text("${mq.level} · ${mq.skill}", style = MaterialTheme.typography.labelLarge, color = RubyRed, fontWeight = FontWeight.Bold)
                                Text("الإجابة الصحيحة: ${mq.options.getOrNull(mq.correctIndex).orEmpty()}", color = NavyDeep, fontWeight = FontWeight.Bold)
                                Text(mq.explanationAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                            }
                        }
                    }
                }
            }

            item {
                Button(
                    onClick = onOpenAcademyMap,
                    colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth().height(50.dp)
                ) {
                    Text("الانتقال إلى خريطة الأكاديمية", fontWeight = FontWeight.ExtraBold)
                }
            }
            item {
                OutlinedButton(
                    onClick = onBack,
                    border = BorderStroke(1.dp, NavyDeep),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("العودة", color = NavyDeep, fontWeight = FontWeight.Bold)
                }
            }
        }
        return
    }

    val q = bank[currentIndex.coerceIn(0, bank.lastIndex)]
    val ratio = (currentIndex + 1).toFloat() / bank.size.toFloat()

    LazyColumn(
        modifier = Modifier.fillMaxSize().background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButtonBack(onBack)
                Text("سؤال ${currentIndex + 1} من ${bank.size}", color = NavyDeep, fontWeight = FontWeight.Bold)
            }
        }
        item {
            LinearProgressIndicator(
                progress = { ratio },
                color = GoldPrimary,
                trackColor = Color.White,
                modifier = Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp))
            )
        }
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(q.skill, color = GoldDark, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold)
                        CefrBadge(level = q.level)
                    }
                    Text(q.questionAr, style = MaterialTheme.typography.titleMedium, color = NavyDeep, fontWeight = FontWeight.Bold)
                    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                        Text(
                            text = q.questionEs,
                            style = MaterialTheme.typography.bodyLarge,
                            color = NavyDeep,
                            fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.fillMaxWidth().background(CreamSurfaceMuted, RoundedCornerShape(12.dp)).padding(12.dp)
                        )
                    }
                }
            }
        }
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                q.options.forEachIndexed { idx, opt ->
                    val selected = selectedOption == idx
                    Card(
                        shape = RoundedCornerShape(14.dp),
                        colors = CardDefaults.cardColors(containerColor = if (selected) GoldSoft else Color.White),
                        border = BorderStroke(if (selected) 2.dp else 1.dp, if (selected) GoldPrimary else CreamBorder),
                        modifier = Modifier.fillMaxWidth().clickable { selectedOption = idx }
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth().padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            RadioButton(
                                selected = selected,
                                onClick = { selectedOption = idx },
                                colors = RadioButtonDefaults.colors(selectedColor = NavyDeep)
                            )
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text(opt, color = NavyDeep, fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal)
                            }
                        }
                    }
                }
            }
        }
        item {
            Button(
                onClick = {
                    val isRight = selectedOption == q.correctIndex
                    answersCorrect[q.id] = isRight
                    perLevelTotal[q.level] = (perLevelTotal[q.level] ?: 0) + 1
                    if (isRight) {
                        perLevelCorrect[q.level] = (perLevelCorrect[q.level] ?: 0) + 1
                    } else {
                        missedItems[q.id] = q
                    }
                    if (currentIndex + 1 < bank.size) {
                        currentIndex += 1
                        selectedOption = -1
                    } else {
                        val totalOk = answersCorrect.values.count { it }
                        val pctScore = ((totalOk.toFloat() / bank.size) * 100f).toInt()
                        val rec = computeRecommendedLevel(perLevelCorrect, perLevelTotal)
                        val weak = missedItems.values.map { "${it.level}: ${it.skill}" }.toSet()
                        onSaveResult(rec, pctScore, weak)
                        finished = true
                    }
                },
                enabled = selectedOption >= 0,
                colors = ButtonDefaults.buttonColors(containerColor = NavyDeep, contentColor = GoldBright),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth().height(50.dp)
            ) {
                Text(if (currentIndex + 1 < bank.size) "السؤال التالي" else "عرض المستوى الموصى به", fontWeight = FontWeight.ExtraBold)
            }
        }
    }
}

@Composable
private fun TextButtonBack(onBack: () -> Unit) {
    Surface(
        shape = RoundedCornerShape(10.dp),
        color = NavyDeep,
        modifier = Modifier.clickable(onClick = onBack)
    ) {
        Text("خروج", color = GoldBright, fontWeight = FontWeight.Bold, modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp))
    }
}

private fun computeRecommendedLevel(correct: Map<String, Int>, total: Map<String, Int>): String {
    val ordered = listOf("A1", "A2", "B1", "B2", "C1", "C2")
    var highestMastered = "A1"
    for (lvl in ordered) {
        val ok = correct[lvl] ?: 0
        val tot = total[lvl] ?: 0
        if (tot > 0 && ok.toFloat() / tot.toFloat() >= 0.75f) {
            highestMastered = lvl
        } else {
            return lvl
        }
    }
    return highestMastered
}
