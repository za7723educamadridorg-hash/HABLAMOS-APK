package org.facilespanol.academy2027.ui.screens

import android.widget.Toast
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
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material.icons.rounded.WifiOff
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
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.R
import org.facilespanol.academy2027.data.ProgressSnapshot
import org.facilespanol.academy2027.data.TrainerMessage
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.DarkGreenSoft
import org.facilespanol.academy2027.ui.theme.DarkGreenSurface
import org.facilespanol.academy2027.ui.theme.EmeraldGradientBrush
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.RubyRedSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun TrainerScreen(
    strings: AppStrings,
    userLevel: String,
    isOnline: Boolean,
    progress: ProgressSnapshot,
    messages: List<TrainerMessage>,
    onBack: () -> Unit,
    onRetryConnection: () -> Boolean,
    onSendPrompt: (String, String, String, String) -> Boolean,
    onSpeak: (String, Float) -> Unit,
    onStartRandomQuiz: () -> Unit,
    onOpenLibrary: () -> Unit,
    onOpenLesson: (String) -> Unit
) {
    val context = LocalContext.current
    val modes = listOf("محادثة واقعية", "تدريب النطق", "تصحيح القواعد")
    val levels = listOf("A1", "A2", "B1", "B2")
    val locations = listOf("المطعم والمقهى", "السفر والمطارات", "بيئة العمل")

    var selectedMode by remember { mutableStateOf(modes.first()) }
    var selectedLevel by remember(userLevel) { mutableStateOf(if (userLevel in levels) userLevel else "A1") }
    var selectedLocation by remember { mutableStateOf(locations.first()) }
    var inputText by remember { mutableStateOf("") }
    var hadOnlineSession by remember { mutableStateOf(isOnline) }

    LaunchedEffect(isOnline) {
        if (isOnline) {
            hadOnlineSession = true
        } else if (hadOnlineSession) {
            Toast.makeText(context, strings.trainerOffline, Toast.LENGTH_LONG).show()
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Hero Header
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(DarkGreen, DarkGreenMid, DarkGreenLight)))
                        .padding(18.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = Color.White.copy(alpha = 0.14f),
                            modifier = Modifier.clickable(onClick = onBack)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Icon(
                                    imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                                    contentDescription = strings.backLabel,
                                    tint = GoldBright,
                                    modifier = Modifier.size(16.dp)
                                )
                                Text(strings.backLabel, color = GoldBright, style = MaterialTheme.typography.labelLarge)
                            }
                        }

                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = Color.White.copy(alpha = 0.14f)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Icon(Icons.Rounded.Timer, contentDescription = null, tint = GoldBright, modifier = Modifier.size(15.dp))
                                Text(
                                    text = "${progress.trainerSecondsToday}s",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = GoldBright
                                )
                            }
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = strings.trainerTitle,
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = if (isOnline) strings.trainerOnline else strings.trainerOffline,
                                style = MaterialTheme.typography.labelLarge,
                                color = if (isOnline) GoldBright else Color(0xFFFFB4B4),
                                fontWeight = FontWeight.Bold
                            )
                            Spacer(Modifier.height(2.dp))
                            Text(
                                text = strings.donMateoSubtitle,
                                style = MaterialTheme.typography.bodyMedium,
                                color = Color.White.copy(alpha = 0.88f)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Image(
                            painter = painterResource(id = R.drawable.academy_emblem),
                            contentDescription = "HABLAMOS 2027",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(58.dp)
                                .clip(RoundedCornerShape(16.dp))
                        )
                    }
                }
            }
        }

        // Quick Actions (Quiz + Library)
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Button(
                    onClick = onStartRandomQuiz,
                    colors = ButtonDefaults.buttonColors(containerColor = GoldPrimary, contentColor = DarkGreen),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Rounded.Quiz, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(strings.quizBtn, fontWeight = FontWeight.Bold)
                }
                OutlinedButton(
                    onClick = onOpenLibrary,
                    border = BorderStroke(1.dp, DarkGreen),
                    shape = RoundedCornerShape(16.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Icon(Icons.Rounded.LocalLibrary, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(strings.navLearn, color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            }
        }

        if (!isOnline) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.5.dp, RubyRed.copy(alpha = 0.55f)),
                    elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(22.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Box(
                            modifier = Modifier
                                .size(64.dp)
                                .background(RubyRedSoft, RoundedCornerShape(18.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(Icons.Rounded.WifiOff, contentDescription = null, tint = RubyRed, modifier = Modifier.size(34.dp))
                        }
                        Spacer(Modifier.height(14.dp))
                        Text(
                            text = strings.trainerOffline,
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.ExtraBold,
                            textAlign = TextAlign.Center
                        )
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = strings.trainerOfflineBody,
                            style = MaterialTheme.typography.bodyLarge,
                            color = TextSecondary,
                            textAlign = TextAlign.Center
                        )
                        Spacer(Modifier.height(16.dp))
                        Button(
                            onClick = {
                                if (!onRetryConnection()) {
                                    Toast.makeText(context, strings.trainerOffline, Toast.LENGTH_SHORT).show()
                                }
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = DarkGreen, contentColor = GoldBright),
                            shape = RoundedCornerShape(16.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Rounded.Refresh, contentDescription = null)
                            Spacer(Modifier.width(6.dp))
                            Text(strings.retryBtn, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        } else {
            // Level & Mode selectors
            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    modes.forEach { m ->
                        FilterCategoryChip(
                            label = m,
                            selected = selectedMode == m,
                            activeColor = DarkGreen,
                            onClick = { selectedMode = m }
                        )
                    }
                }
            }

            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    levels.forEach { lvl ->
                        FilterLevelChip(
                            label = lvl,
                            selected = selectedLevel == lvl,
                            useGoldActive = true,
                            onClick = { selectedLevel = lvl }
                        )
                    }
                    locations.forEach { loc ->
                        FilterCategoryChip(
                            label = loc,
                            selected = selectedLocation == loc,
                            activeColor = DarkGreenMid,
                            onClick = { selectedLocation = loc }
                        )
                    }
                }
            }

            items(messages, key = { it.id }) { msg ->
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = if (msg.isTutor) Color.White else DarkGreen),
                    border = BorderStroke(
                        1.dp,
                        when {
                            msg.hasError -> RubyRed.copy(alpha = 0.5f)
                            msg.isTutor -> GoldPrimary.copy(alpha = 0.6f)
                            else -> DarkGreen
                        }
                    ),
                    elevation = CardDefaults.cardElevation(defaultElevation = 6.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = if (msg.isTutor) "Don Mateo · ${msg.timestampLabel}" else strings.userMessageSubtitle,
                                style = MaterialTheme.typography.labelMedium,
                                color = if (msg.isTutor) TextSecondary else GoldBright
                            )
                            if (msg.isTutor) {
                                IconButton(
                                    onClick = { onSpeak(msg.correctedEs.ifBlank { msg.textEs }, 0.9f) },
                                    modifier = Modifier.size(30.dp)
                                ) {
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = strings.listenLabel, tint = DarkGreen, modifier = Modifier.size(18.dp))
                                }
                            }
                        }

                        if (msg.hasError && msg.ruleTitleAr.isNotBlank()) {
                            Spacer(Modifier.height(4.dp))
                            Surface(
                                shape = RoundedCornerShape(10.dp),
                                color = RubyRedSoft
                            ) {
                                Text(
                                    text = msg.ruleTitleAr,
                                    style = MaterialTheme.typography.labelMedium,
                                    color = RubyRed,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                                )
                            }
                        }

                        Spacer(Modifier.height(8.dp))

                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = if (msg.isTutor) CreamSurfaceMuted else DarkGreenSurface,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                    Text(
                                        text = msg.textEs,
                                        style = MaterialTheme.typography.bodyLarge.copy(textAlign = TextAlign.Left),
                                        color = if (msg.isTutor) DarkGreen else Color.White,
                                        fontWeight = FontWeight.SemiBold,
                                        modifier = Modifier.fillMaxWidth()
                                    )
                                }
                                if (msg.textAr.isNotBlank()) {
                                    Spacer(Modifier.height(8.dp))
                                    Text(
                                        text = msg.textAr,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = if (msg.isTutor) TextSecondary else GoldSoft,
                                        modifier = Modifier.fillMaxWidth()
                                    )
                                }
                            }
                        }

                        if (msg.isTutor && msg.linkedLessonId.isNotBlank() && msg.linkedLessonNumber > 0) {
                            Spacer(Modifier.height(10.dp))
                            Box(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(EmeraldGradientBrush)
                                    .clickable { onOpenLesson(msg.linkedLessonId) }
                                    .padding(vertical = 11.dp, horizontal = 12.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = strings.openLessonNumberFmt(msg.linkedLessonNumber),
                                    color = GoldBright,
                                    style = MaterialTheme.typography.labelLarge,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        }
                    }
                }
            }

            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedTextField(
                        value = inputText,
                        onValueChange = { inputText = it },
                        placeholder = { Text(strings.inputPlaceholder) },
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
                            .size(52.dp)
                            .clip(RoundedCornerShape(16.dp))
                            .background(if (isOnline && inputText.isNotBlank()) DarkGreen else Color.Gray)
                            .clickable(enabled = isOnline && inputText.isNotBlank()) {
                                val sent = onSendPrompt(selectedMode, selectedLevel, selectedLocation, inputText)
                                if (sent) {
                                    inputText = ""
                                } else {
                                    Toast.makeText(context, strings.trainerOffline, Toast.LENGTH_LONG).show()
                                }
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.AutoMirrored.Rounded.Send, contentDescription = null, tint = GoldBright)
                    }
                }
            }
        }

        item { Spacer(Modifier.height(12.dp)) }
    }
}
