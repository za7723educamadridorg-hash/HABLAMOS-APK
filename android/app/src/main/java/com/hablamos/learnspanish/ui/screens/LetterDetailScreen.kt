package com.hablamos.learnspanish.ui.screens

import androidx.compose.animation.AnimatedVisibility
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
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Translate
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
import androidx.compose.ui.unit.sp
import com.hablamos.learnspanish.data.LetterItem
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.CreamSurfaceMuted
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun LetterDetailScreen(
    letter: LetterItem?,
    onBack: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onMarkRead: (String) -> Unit,
    onStartQuiz: (LetterItem) -> Unit
) {
    if (letter == null) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .background(CreamBackground)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("الرسالة غير موجودة", style = MaterialTheme.typography.titleLarge)
            Spacer(Modifier.height(12.dp))
            BackToHomeButton(onClick = onBack, label = "الرسائل")
        }
        return
    }

    var showTranslation by remember { mutableStateOf(false) }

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
                BackToHomeButton(onClick = onBack, label = "الرسائل")
                CefrBadge(level = letter.level)
            }
        }

        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.7f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Text(
                        text = "${letter.city}, إسبانيا · ${letter.dateLabel}",
                        style = MaterialTheme.typography.labelMedium,
                        color = GoldDark,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = "من: ${letter.senderName}",
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                    if (letter.senderRoleAr.isNotBlank()) {
                        Text(letter.senderRoleAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = letter.titleEs,
                        style = MaterialTheme.typography.headlineMedium,
                        color = DarkGreen
                    )
                    Text(
                        text = letter.titleAr,
                        style = MaterialTheme.typography.titleMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(12.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        OutlinedButton(
                            onClick = { onSpeak(letter.bodyEs, 1.0f) },
                            border = BorderStroke(1.dp, DarkGreen),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("طبيعي", color = DarkGreen)
                        }
                        OutlinedButton(
                            onClick = { onSpeak(letter.bodyEs, 0.6f) },
                            border = BorderStroke(1.dp, GoldDark),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = GoldDark, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text("بطيء", color = GoldDark)
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Text(
                        text = letter.bodyEs,
                        style = MaterialTheme.typography.bodyLarge,
                        color = DarkGreen,
                        lineHeight = 26.sp
                    )
                    Spacer(Modifier.height(14.dp))
                    OutlinedButton(
                        onClick = { showTranslation = !showTranslation },
                        border = BorderStroke(1.dp, GoldPrimary),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Icon(Icons.Rounded.Translate, contentDescription = null, tint = GoldDark, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(if (showTranslation) "إخفاء الترجمة العربية" else "عرض الترجمة العربية", color = DarkGreen)
                    }
                    AnimatedVisibility(visible = showTranslation) {
                        Card(
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = CreamSurfaceMuted),
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(top = 10.dp)
                        ) {
                            Text(
                                text = letter.translationAr,
                                style = MaterialTheme.typography.bodyLarge,
                                color = DarkGreen,
                                modifier = Modifier.padding(14.dp)
                            )
                        }
                    }
                    if (letter.hintAr.isNotBlank()) {
                        Spacer(Modifier.height(10.dp))
                        Card(
                            shape = RoundedCornerShape(12.dp),
                            colors = CardDefaults.cardColors(containerColor = GoldSoft),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = "تلميح لغوي: ${letter.hintAr}",
                                style = MaterialTheme.typography.bodyMedium,
                                color = DarkGreen,
                                modifier = Modifier.padding(12.dp)
                            )
                        }
                    }
                }
            }
        }

        if (letter.glossary.isNotEmpty()) {
            item {
                Text("قاموس الرسالة", style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
            }
            items(letter.glossary) { g ->
                Card(
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(g.word, style = MaterialTheme.typography.titleMedium, color = DarkGreen, fontWeight = FontWeight.Bold)
                            Text(g.meaningAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                        }
                        OutlinedButton(
                            onClick = { onSpeak(g.word, 0.9f) },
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

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Button(
                    onClick = { onMarkRead(letter.id) },
                    colors = ButtonDefaults.buttonColors(containerColor = DarkGreen, contentColor = GoldPrimary),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Rounded.CheckCircle, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(if (letter.isRead) "مقروءة" else "تمت القراءة")
                }
                if (letter.questions.isNotEmpty()) {
                    Button(
                        onClick = { onStartQuiz(letter) },
                        colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = DarkGreen),
                        shape = RoundedCornerShape(14.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("اختبار الفهم", fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
