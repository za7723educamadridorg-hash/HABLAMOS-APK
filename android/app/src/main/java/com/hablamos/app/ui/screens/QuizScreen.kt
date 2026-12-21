package com.hablamos.app.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material.icons.rounded.Error
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalError
import com.hablamos.app.ui.theme.RoyalGold
import com.hablamos.app.ui.theme.RoyalMuted
import com.hablamos.app.ui.theme.RoyalSuccess
import com.hablamos.app.viewmodel.QuizUiState

@Composable
fun QuizScreen(
    state: QuizUiState,
    onSelectOption: (Int) -> Unit,
    onCheckAnswer: () -> Unit,
    onNextQuestion: () -> Unit,
    onRetryQuiz: () -> Unit,
    onFinish: () -> Unit
) {
    if (state.isLoading) {
        Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            CircularProgressIndicator(color = RoyalEmerald)
        }
        return
    }

    if (state.isFinished) {
        val total = state.questions.size
        val passed = total > 0 && state.correctCount * 2 >= total
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Icon(
                imageVector = Icons.Rounded.EmojiEvents,
                contentDescription = null,
                tint = if (passed) RoyalGold else RoyalMuted,
                modifier = Modifier.size(72.dp)
            )
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                text = if (passed) "أحسنت! تم إتمام الاختبار" else "أعد المحاولة لترسيخ القاعدة",
                style = MaterialTheme.typography.headlineSmall
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = "النتيجة: ${state.correctCount} / $total",
                style = MaterialTheme.typography.titleLarge,
                color = RoyalEmerald
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = state.lessonTitleAr,
                style = MaterialTheme.typography.bodyMedium,
                color = RoyalMuted
            )
            Spacer(modifier = Modifier.height(24.dp))
            Button(
                onClick = onFinish,
                colors = ButtonDefaults.buttonColors(containerColor = RoyalEmerald),
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("العودة إلى الدرس")
            }
            Spacer(modifier = Modifier.height(10.dp))
            OutlinedButton(
                onClick = onRetryQuiz,
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("إعادة الاختبار")
            }
        }
        return
    }

    val question = state.currentQuestion ?: return
    val total = state.questions.size

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "السؤال ${state.currentIndex + 1} من $total",
                style = MaterialTheme.typography.labelMedium,
                color = RoyalMuted
            )
            Surface(
                color = when (question.difficulty) {
                    "easy" -> Color(0xFFD1FAE5)
                    "medium" -> Color(0xFFFEF3C7)
                    else -> Color(0xFFFEE2E2)
                },
                shape = RoundedCornerShape(8.dp)
            ) {
                Text(
                    text = question.difficultyAr,
                    style = MaterialTheme.typography.labelMedium,
                    color = when (question.difficulty) {
                        "easy" -> Color(0xFF065F46)
                        "medium" -> Color(0xFF92400E)
                        else -> Color(0xFF991B1B)
                    },
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                    fontWeight = FontWeight.Bold
                )
            }
        }

        LinearProgressIndicator(
            progress = { (state.currentIndex + 1).toFloat() / total.toFloat() },
            modifier = Modifier
                .fillMaxWidth()
                .height(8.dp)
                .clip(RoundedCornerShape(8.dp)),
            color = RoyalEmerald,
            trackColor = Color(0xFFE7E2D6)
        )

        Card(
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(containerColor = Color.White),
            elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier.padding(18.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = question.questionAr,
                    style = MaterialTheme.typography.titleMedium
                )
                Text(
                    text = question.questionEs,
                    style = MaterialTheme.typography.titleLarge,
                    color = RoyalEmerald
                )
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            question.options.forEachIndexed { index, optionText ->
                val isSelected = state.selectedOption == index
                val isCorrectOption = index == question.correctIndex
                val borderColor = when {
                    !state.isAnswerChecked && isSelected -> RoyalEmerald
                    state.isAnswerChecked && isCorrectOption -> RoyalSuccess
                    state.isAnswerChecked && isSelected && !isCorrectOption -> RoyalError
                    else -> Color(0xFFE2DDD0)
                }
                val bgColor = when {
                    state.isAnswerChecked && isCorrectOption -> Color(0xFFECFDF5)
                    state.isAnswerChecked && isSelected && !isCorrectOption -> Color(0xFFFEF2F2)
                    isSelected -> Color(0xFFF0F9F4)
                    else -> Color.White
                }

                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = bgColor),
                    border = BorderStroke(1.5.dp, borderColor),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable(enabled = !state.isAnswerChecked) {
                            onSelectOption(index)
                        }
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 12.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        RadioButton(
                            selected = isSelected,
                            onClick = { onSelectOption(index) },
                            enabled = !state.isAnswerChecked,
                            colors = RadioButtonDefaults.colors(selectedColor = RoyalEmerald)
                        )
                        Spacer(modifier = Modifier.width(6.dp))
                        Text(
                            text = optionText,
                            style = MaterialTheme.typography.bodyLarge,
                            modifier = Modifier.weight(1f)
                        )
                        if (state.isAnswerChecked && isCorrectOption) {
                            Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = RoyalSuccess)
                        } else if (state.isAnswerChecked && isSelected && !isCorrectOption) {
                            Icon(Icons.Rounded.Error, contentDescription = null, tint = RoyalError)
                        }
                    }
                }
            }
        }

        if (state.isAnswerChecked) {
            val isCorrect = state.selectedOption == question.correctIndex
            Surface(
                color = if (isCorrect) Color(0xFFECFDF5) else Color(0xFFFEF2F2),
                shape = RoundedCornerShape(14.dp),
                border = BorderStroke(1.dp, if (isCorrect) RoyalSuccess else RoyalError),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = if (isCorrect) "إجابة صحيحة" else "إجابة غير صحيحة",
                        style = MaterialTheme.typography.titleMedium,
                        color = if (isCorrect) RoyalSuccess else RoyalError
                    )
                    Text(
                        text = question.explanationAr,
                        style = MaterialTheme.typography.bodyMedium
                    )
                }
            }
        }

        if (!state.isAnswerChecked) {
            Button(
                onClick = onCheckAnswer,
                enabled = state.selectedOption != null,
                colors = ButtonDefaults.buttonColors(containerColor = RoyalEmerald),
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("تحقق من الإجابة")
            }
        } else {
            Button(
                onClick = onNextQuestion,
                colors = ButtonDefaults.buttonColors(containerColor = RoyalEmerald),
                shape = RoundedCornerShape(14.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(if (state.currentIndex + 1 >= total) "عرض النتيجة" else "السؤال التالي")
            }
        }
    }
}
