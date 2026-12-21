package com.hablamos.app.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CalendarToday
import androidx.compose.material.icons.rounded.Psychology
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.R
import com.hablamos.app.data.ProgressSnapshot
import com.hablamos.app.data.TrainerMessage
import com.hablamos.app.ui.theme.CreamBackground
import com.hablamos.app.ui.theme.CreamBorder
import com.hablamos.app.ui.theme.CreamSurfaceMuted
import com.hablamos.app.ui.theme.DarkGreen
import com.hablamos.app.ui.theme.DarkGreenSurface
import com.hablamos.app.ui.theme.GoldPrimary
import com.hablamos.app.ui.theme.GoldSoft
import com.hablamos.app.ui.theme.RoyalNavy
import com.hablamos.app.ui.theme.TextSecondary

@Composable
fun TrainerScreen(
    progress: ProgressSnapshot,
    messages: List<TrainerMessage>,
    onSendPrompt: (String, String, String, String) -> Unit,
    onSpeak: (String, Float) -> Unit,
    onStartRandomQuiz: () -> Unit,
    onStartVocabQuiz: (Boolean) -> Unit,
    onOpenSavedVocab: () -> Unit,
    onOpenMyCenter: () -> Unit
) {
    val modes = listOf("محادثة واقعية", "تدريب النطق", "تصحيح القواعد")
    val levels = listOf("A1", "A2", "B1", "B2", "C1", "C2")
    val locations = listOf("المطعم والمقهى", "السفر والمطارات", "بيئة العمل")

    var selectedMode by remember { mutableStateOf(modes.first()) }
    var selectedLevel by remember { mutableStateOf("B1") }
    var selectedLocation by remember { mutableStateOf(locations.first()) }
    var inputText by remember { mutableStateOf("") }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Dark Green Hero Card matching screenshot
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.55f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "المدرب الذكي: الأستاذ دون ماتيو 2.0",
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "0€ · بلا حدود",
                                style = MaterialTheme.typography.labelLarge,
                                color = GoldPrimary,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "محادثة واقعية، نطق صوتي، قواعد، تمثيل أدوار، وتعليم مكيّف لمستواك مجاناً",
                                style = MaterialTheme.typography.bodyMedium,
                                color = CreamBackground.copy(alpha = 0.9f)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Image(
                            painter = painterResource(id = R.drawable.academy_emblem),
                            contentDescription = "HABLAMOS 2027",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(68.dp)
                                .clip(RoundedCornerShape(16.dp))
                        )
                    }

                    Spacer(Modifier.height(12.dp))

                    Surface(
                        shape = RoundedCornerShape(50),
                        color = DarkGreenSurface,
                        border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f))
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 7.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Icon(Icons.Rounded.Timer, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp))
                            Text(
                                text = "مهمة دون ماتيو اليومية: ${progress.trainerSecondsToday}/120ث",
                                style = MaterialTheme.typography.labelLarge,
                                color = GoldSoft
                            )
                        }
                    }

                    Spacer(Modifier.height(12.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = DarkGreenSurface,
                            border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.4f)),
                            modifier = Modifier
                                .weight(1f)
                                .clickable(onClick = onOpenMyCenter)
                        ) {
                            Row(
                                modifier = Modifier.padding(vertical = 12.dp, horizontal = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Icon(Icons.Rounded.CalendarToday, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("خططي اليومية", color = Color.White, fontWeight = FontWeight.Bold)
                            }
                        }
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = DarkGreenSurface,
                            border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.4f)),
                            modifier = Modifier
                                .weight(1f)
                                .clickable { onStartVocabQuiz(true) }
                        ) {
                            Row(
                                modifier = Modifier.padding(vertical = 12.dp, horizontal = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Icon(Icons.Rounded.Psychology, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("مراجعة أخطائي", color = Color.White, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }

        // Daily Practice / Random Quiz / Saved Words action row
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Button(
                    onClick = onStartRandomQuiz,
                    colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = DarkGreen),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.weight(1.2f)
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("اختبار عشوائي", fontWeight = FontWeight.Bold)
                }
                OutlinedButton(
                    onClick = onOpenSavedVocab,
                    border = BorderStroke(1.dp, DarkGreen),
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Rounded.Bookmark, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(4.dp))
                    Text("المحفوظة (${progress.savedVocabCount})", color = DarkGreen)
                }
            }
        }

        // Mode chips (Dark Blue active matching screenshot)
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("الوضع:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                modes.forEach { m ->
                    FilterCategoryChip(
                        label = m,
                        selected = selectedMode == m,
                        activeColor = RoyalNavy,
                        onClick = { selectedMode = m }
                    )
                }
            }
        }

        // Level chips (Dark Green active matching screenshot)
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("مستواك:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                levels.forEach { lvl ->
                    FilterLevelChip(
                        label = lvl,
                        selected = selectedLevel == lvl,
                        useGoldActive = false,
                        onClick = { selectedLevel = lvl }
                    )
                }
            }
        }

        // Location chips
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("الموقف:", style = MaterialTheme.typography.labelLarge, color = TextSecondary)
                locations.forEach { loc ->
                    FilterCategoryChip(
                        label = loc,
                        selected = selectedLocation == loc,
                        activeColor = DarkGreen,
                        onClick = { selectedLocation = loc }
                    )
                }
            }
        }

        // Tutor chat messages
        items(messages, key = { it.id }) { msg ->
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = if (msg.isTutor) Color.White else DarkGreen),
                border = BorderStroke(
                    1.dp,
                    if (msg.isTutor) GoldPrimary.copy(alpha = 0.65f) else DarkGreen
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = if (msg.isTutor) "الأستاذ دون ماتيو · ${msg.timestampLabel}" else "أنت · ${msg.timestampLabel}",
                            style = MaterialTheme.typography.labelMedium,
                            color = if (msg.isTutor) TextSecondary else GoldSoft
                        )
                        if (msg.isTutor) {
                            IconButton(
                                onClick = { onSpeak(msg.textEs, 0.9f) },
                                modifier = Modifier.size(28.dp)
                            ) {
                                Icon(Icons.Rounded.VolumeUp, contentDescription = "نطق", tint = DarkGreen, modifier = Modifier.size(18.dp))
                            }
                        }
                    }
                    Spacer(Modifier.height(6.dp))
                    Surface(
                        shape = RoundedCornerShape(12.dp),
                        color = if (msg.isTutor) CreamSurfaceMuted else DarkGreenSurface,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(12.dp)) {
                            Text(
                                text = msg.textEs,
                                style = MaterialTheme.typography.bodyLarge,
                                color = if (msg.isTutor) DarkGreen else Color.White,
                                fontWeight = FontWeight.SemiBold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = msg.textAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = if (msg.isTutor) TextSecondary else GoldSoft
                            )
                        }
                    }
                }
            }
        }

        // Offline prompt composer
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                OutlinedTextField(
                    value = inputText,
                    onValueChange = { inputText = it },
                    placeholder = { Text("اكتب جملتك بالإسبانية للتدريب...") },
                    singleLine = true,
                    shape = RoundedCornerShape(16.dp),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = Color.White,
                        unfocusedContainerColor = Color.White,
                        focusedBorderColor = DarkGreen,
                        unfocusedBorderColor = CreamBorder
                    ),
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .size(50.dp)
                        .background(DarkGreen, RoundedCornerShape(14.dp))
                        .clickable {
                            onSendPrompt(selectedMode, selectedLevel, selectedLocation, inputText)
                            inputText = ""
                        },
                    contentAlignment = Alignment.Center
                ) {
                    Icon(Icons.AutoMirrored.Rounded.Send, contentDescription = "إرسال", tint = GoldPrimary)
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
