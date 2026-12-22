package com.hablamos.learnspanish.ui.screens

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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.MailOutline
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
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
import com.hablamos.learnspanish.data.LetterItem
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun LettersScreen(
    letters: List<LetterItem>,
    onBackHome: () -> Unit,
    onOpenLetter: (String) -> Unit
) {
    var selectedLevel by remember { mutableStateOf("الكل") }
    var featuredOffset by remember {
        mutableStateOf(java.util.Calendar.getInstance().get(java.util.Calendar.DAY_OF_YEAR))
    }
    val levels = listOf("الكل", "A1", "A2", "B1", "B2", "C1", "C2")
    val featured = if (letters.isEmpty()) null else letters[kotlin.math.abs(featuredOffset) % letters.size]
    val filtered = remember(letters, selectedLevel) {
        if (selectedLevel == "الكل") letters else letters.filter { it.level == selectedLevel }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Header
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.7f)),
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
                                text = "UNA CARTA DE ESPAÑA",
                                style = MaterialTheme.typography.labelMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "رسالة اليوم من إسبانيا",
                                style = MaterialTheme.typography.headlineMedium,
                                color = DarkGreen
                            )
                        }
                        BackToHomeButton(onClick = onBackHome)
                    }
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = "اقرأ رسالة إسبانية شخصية قصيرة مصممة لمستواك (${letters.count { it.isRead }}/${letters.size} مقروءة)",
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                }
            }
        }

        // Dynamic featured letter card (rotates by day or tap)
        if (featured != null) {
            item {
                Card(
                    shape = RoundedCornerShape(22.dp),
                    colors = CardDefaults.cardColors(containerColor = DarkGreen),
                    border = BorderStroke(1.dp, GoldPrimary),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Rounded.MailOutline, contentDescription = null, tint = GoldPrimary)
                                Spacer(Modifier.width(8.dp))
                                Text(
                                    text = "${featured.city}, إسبانيا",
                                    style = MaterialTheme.typography.titleMedium,
                                    color = GoldPrimary,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                            CefrBadge(level = featured.level)
                        }
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = featured.situationLabelAr.ifBlank { featured.titleAr },
                            style = MaterialTheme.typography.titleLarge,
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = featured.dateLabel,
                            style = MaterialTheme.typography.bodyMedium,
                            color = GoldSoft
                        )
                        Text(
                            text = "من: ${featured.senderName}",
                            style = MaterialTheme.typography.bodyMedium,
                            color = CreamBackground
                        )
                        Spacer(Modifier.height(14.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Button(
                                onClick = { onOpenLetter(featured.id) },
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = GoldPrimary,
                                    contentColor = DarkGreen
                                ),
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.weight(1.3f)
                            ) {
                                Text("أبدأ القراءة", fontWeight = FontWeight.ExtraBold)
                            }
                            androidx.compose.material3.OutlinedButton(
                                onClick = { featuredOffset += 1 + kotlin.random.Random(System.nanoTime()).nextInt(maxOf(1, letters.size - 1)) },
                                border = BorderStroke(1.dp, GoldPrimary),
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.weight(1f)
                            ) {
                                Text("رسالة أخرى", color = GoldPrimary, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }

        // Level filter
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("المستوى:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                levels.forEach { lvl ->
                    FilterLevelChip(
                        label = lvl,
                        selected = selectedLevel == lvl,
                        useGoldActive = true,
                        onClick = { selectedLevel = lvl }
                    )
                }
            }
        }

        items(filtered, key = { it.id }) { letter ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (letter.isRead) DarkGreen.copy(alpha = 0.45f) else CreamBorder),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenLetter(letter.id) }
            ) {
                Column(modifier = Modifier.padding(15.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            CefrBadge(level = letter.level)
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = "${letter.city} · ${letter.senderName}",
                                style = MaterialTheme.typography.labelMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        if (letter.isRead) {
                            Icon(Icons.Rounded.CheckCircle, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(18.dp))
                        }
                    }
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = letter.titleEs,
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = letter.titleAr,
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = "${letter.dateLabel} · ${letter.questions.size} أسئلة",
                        style = MaterialTheme.typography.labelMedium,
                        color = TextSecondary
                    )
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
