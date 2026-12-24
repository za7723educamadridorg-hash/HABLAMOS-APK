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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.ActiveQuizSession
import org.facilespanol.academy2027.data.QuizShuffler
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.RubyRedSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun QuizScreen(
    session: ActiveQuizSession?,
    onBack: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onFinishQuiz: (Int, Int) -> Unit,
    onReshuffleRetry: () -> Unit
) {
    if (session == null || session.questions.isEmpty()) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("لا توجد أسئلة متاحة حالياً.", style = MaterialTheme.typography.titleLarge, color = DarkGreen)
            Spacer(Modifier.height(12.dp))
            BackToHomeButton(onClick = onBack, label = "رجوع")
        }
        return
    }

    var currentIndex by remember(session) { mutableIntStateOf(0) }
    var retryNonce by remember(session, currentIndex) { mutableIntStateOf(0) }
    var lastCorrectIndex by remember(session, currentIndex) { mutableIntStateOf(-1) }
    var selectedOption by remember(session, currentIndex, retryNonce) { mutableIntStateOf(-1) }
    var checked by remember(session, currentIndex, retryNonce) { mutableStateOf(false) }
    var score by remember(session) { mutableIntStateOf(0) }
    var finished by remember(session) { mutableStateOf(false) }
    var missedQuestions by remember(session) { mutableStateOf<List<org.facilespanol.academy2027.data.UnifiedQuizQuestion>>(emptyList()) }

    val questions = session.questions
    val total = questions.size

    if (finished) {
        val ratio = if (total == 0) 0f else score.toFloat() / total.toFloat()
        val pct = (ratio * 100f).toInt()
        val passed = pct >= 70
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground),
            contentPadding = PaddingValues(20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(2.dp, if (passed) GoldPrimary else RubyRed.copy(alpha = 0.55f)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Icon(
                            imageVector = if (passed) Icons.Rounded.EmojiEvents else Icons.Rounded.CheckCircle,
                            contentDescription = null,
                            tint = if (passed) GoldPrimary else RubyRed,
                            modifier = Modifier.size(56.dp)
                        )
                        Spacer(Modifier.height(12.dp))
                        Text(
                            text = if (passed) "ممتاز! اجتزت التقييم بنجاح (70%+)" else "لم تبلغ عتبة النجاح (70%) بعد",
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen
                        )
                        Spacer(Modifier.height(6.dp))
                        Text(
                            text = session.titleAr,
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                        Spacer(Modifier.height(12.dp))
                        Text(
                            text = "$score / $total  ($pct%)",
                            style = MaterialTheme.typography.headlineLarge,
                            color = if (passed) DarkGreen else RubyRed,
                            fontWeight = FontWeight.ExtraBold
                        )
                        if (!passed) {
                            Spacer(Modifier.height(8.dp))
                            Text(
                                text = "راجع الإجابات الخاطئة وتفسيراتها أدناه ثم أعد المحاولة بترتيب أسئلة جديد.",
                                style = MaterialTheme.typography.bodyMedium,
                                color = RubyRed
                            )
                        }
                        Spacer(Modifier.height(18.dp))
                        Button(
                            onClick = onReshuffleRetry,
                            colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = DarkGreen),
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Rounded.Refresh, contentDescription = null)
                            Spacer(Modifier.width(6.dp))
                            Text("محاولة جديدة بترتيب مختلف", fontWeight = FontWeight.Bold)
                        }
                        Spacer(Modifier.height(8.dp))
                        OutlinedButton(
                            onClick = onBack,
                            border = BorderStroke(1.dp, DarkGreen),
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("العودة", color = DarkGreen, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
            if (missedQuestions.isNotEmpty()) {
                item {
                    Text(
                        text = "تحليل الأخطاء ونقاط المراجعة (${missedQuestions.size})",
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.ExtraBold,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
                missedQuestions.forEach { mq ->
                    item(key = "miss_${mq.id}") {
                        Card(
                            shape = RoundedCornerShape(16.dp),
                            colors = CardDefaults.cardColors(containerColor = RubyRedSoft),
                            border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.45f)),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(
                                modifier = Modifier.padding(14.dp),
                                verticalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Text(mq.questionAr, style = MaterialTheme.typography.labelLarge, color = RubyRed, fontWeight = FontWeight.Bold)
                                if (mq.questionEs.isNotBlank()) {
                                    Text(mq.questionEs, style = MaterialTheme.typography.bodyMedium, color = DarkGreen, fontWeight = FontWeight.SemiBold)
                                }
                                Text(
                                    text = "الإجابة الصحيحة: ${mq.options.getOrNull(mq.correctIndex).orEmpty()}",
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.Bold
                                )
                                if (mq.explanationAr.isNotBlank()) {
                                    Text(mq.explanationAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                                }
                            }
                        }
                    }
                }
            }
        }
        return
    }

    val rawQuestion = questions[currentIndex.coerceIn(0, total - 1)]
    // ALWAYS reshuffle per questionId + retryNonce with SecureRandom + nanoTime + hashCode.
    // NEVER cached or saved in Room/DataStore.
    val question = remember(session.sourceId, rawQuestion.id, retryNonce) {
        QuizShuffler.shuffleSingle(
            question = rawQuestion,
            avoidCorrectIndex = if (retryNonce > 0) lastCorrectIndex else -1
        )
    }
    val progressRatio = (currentIndex + 1).toFloat() / total.toFloat()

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
                BackToHomeButton(onClick = onBack, label = "خروج")
                Text(
                    text = "سؤال ${currentIndex + 1} من $total",
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        item {
            LinearProgressIndicator(
                progress = { progressRatio },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp)
                    .clip(RoundedCornerShape(4.dp)),
                color = GoldPrimary,
                trackColor = Color.White
            )
        }

        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = question.titleAr.ifBlank { session.titleAr },
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark,
                            fontWeight = FontWeight.Bold
                        )
                        CefrBadge(level = question.level)
                    }
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = question.questionAr,
                        style = MaterialTheme.typography.titleLarge,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                    if (question.questionEs.isNotBlank()) {
                        Spacer(Modifier.height(10.dp))
                        Card(
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = if (question.isListening && !checked) "اضغط للاستماع إلى الجملة الصوتية" else question.questionEs,
                                    style = MaterialTheme.typography.bodyLarge,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.SemiBold,
                                    modifier = Modifier.weight(1f)
                                )
                                OutlinedButton(
                                    onClick = { onSpeak(question.questionEs, 0.9f) },
                                    border = BorderStroke(1.dp, DarkGreen),
                                    shape = RoundedCornerShape(10.dp),
                                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 6.dp)
                                ) {
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                                }
                            }
                        }
                    }
                    if (question.hintAr.isNotBlank() && !checked) {
                        Spacer(Modifier.height(8.dp))
                        Text("تلميح: ${question.hintAr}", style = MaterialTheme.typography.bodyMedium, color = GoldDark)
                    }
                }
            }
        }

        // Dynamic shuffled options
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                question.options.forEachIndexed { idx, optText ->
                    val isSelected = selectedOption == idx
                    val isCorrect = idx == question.correctIndex
                    val bgColor = when {
                        checked && isCorrect -> Color(0xFFE6F4EA)
                        checked && isSelected && !isCorrect -> RubyRedSoft
                        isSelected -> GoldSoft
                        else -> Color.White
                    }
                    val borderColor = when {
                        checked && isCorrect -> DarkGreen
                        checked && isSelected && !isCorrect -> RubyRed
                        isSelected -> GoldPrimary
                        else -> CreamBorder
                    }
                    Card(
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = bgColor),
                        border = BorderStroke(if (isSelected || (checked && isCorrect)) 2.dp else 1.dp, borderColor),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable(enabled = !checked) { selectedOption = idx }
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 12.dp, vertical = 12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            RadioButton(
                                selected = isSelected,
                                onClick = { if (!checked) selectedOption = idx },
                                colors = RadioButtonDefaults.colors(
                                    selectedColor = DarkGreen,
                                    unselectedColor = TextSecondary
                                )
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = optText,
                                style = MaterialTheme.typography.bodyLarge,
                                color = DarkGreen,
                                fontWeight = if (isSelected || (checked && isCorrect)) FontWeight.Bold else FontWeight.Normal,
                                modifier = Modifier.weight(1f)
                            )
                        }
                    }
                }
            }
        }

        if (checked && question.explanationAr.isNotBlank()) {
            item {
                val gotRight = selectedOption == question.correctIndex
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = if (gotRight) Color(0xFFE6F4EA) else RubyRedSoft
                    ),
                    border = BorderStroke(1.dp, if (gotRight) DarkGreen else RubyRed),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(
                            text = if (gotRight) "إجابة صحيحة!" else "إجابة غير صحيحة — الإجابة الصحيحة موضحة أعلاه",
                            style = MaterialTheme.typography.labelLarge,
                            color = if (gotRight) DarkGreen else RubyRed,
                            fontWeight = FontWeight.Bold
                        )
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = question.explanationAr,
                            style = MaterialTheme.typography.bodyMedium,
                            color = DarkGreen
                        )
                    }
                }
            }
        }

        item {
            if (!checked) {
                Button(
                    onClick = {
                        if (selectedOption >= 0) {
                            checked = true
                            lastCorrectIndex = question.correctIndex
                            if (selectedOption == question.correctIndex) {
                                score += 1
                            } else if (missedQuestions.none { it.id == question.id }) {
                                missedQuestions = missedQuestions + question
                            }
                        }
                    },
                    enabled = selectedOption >= 0,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = DarkGreen,
                        contentColor = GoldPrimary
                    ),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                ) {
                    Text("تحقق من الإجابة", fontWeight = FontWeight.Bold)
                }
            } else {
                val gotWrong = selectedOption != question.correctIndex
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    if (gotWrong) {
                        OutlinedButton(
                            onClick = {
                                lastCorrectIndex = question.correctIndex
                                retryNonce += 1
                            },
                            border = BorderStroke(1.5.dp, RubyRed),
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(48.dp)
                        ) {
                            Icon(Icons.Rounded.Refresh, contentDescription = null, tint = RubyRed, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("أعد نفس السؤال بترتيب جديد", color = RubyRed, fontWeight = FontWeight.Bold)
                        }
                    }
                    Button(
                        onClick = {
                            if (currentIndex + 1 < total) {
                                currentIndex += 1
                            } else {
                                onFinishQuiz(score, total)
                                finished = true
                            }
                        },
                        colors = ButtonDefaults.buttonColors(
                            containerColor = GoldPrimary,
                            contentColor = DarkGreen
                        ),
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(50.dp)
                    ) {
                        Text(
                            text = if (currentIndex + 1 < total) "السؤال التالي" else "عرض النتيجة",
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
