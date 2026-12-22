package com.hablamos.learnspanish.ui.screens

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
import androidx.compose.material.icons.automirrored.rounded.Send
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CalendarToday
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.Psychology
import androidx.compose.material.icons.rounded.Quiz
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.School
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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.hablamos.learnspanish.R
import com.hablamos.learnspanish.data.ProgressSnapshot
import com.hablamos.learnspanish.data.TrainerMessage
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.CreamSurfaceMuted
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.DarkGreenSurface
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.RubyRedSoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun TrainerScreen(
    isOnline: Boolean,
    progress: ProgressSnapshot,
    messages: List<TrainerMessage>,
    onRetryConnection: () -> Boolean,
    onSendPrompt: (String, String, String, String) -> Boolean,
    onSpeak: (String, Float) -> Unit,
    onStartRandomQuiz: () -> Unit,
    onStartVocabQuiz: (Boolean) -> Unit,
    onOpenSavedVocab: () -> Unit,
    onOpenMyCenter: () -> Unit,
    onOpenGrammar: () -> Unit,
    onOpenLesson: (String) -> Unit,
    onOpenVocab: () -> Unit,
    onOpenSentences: () -> Unit
) {
    val context = LocalContext.current
    val modes = listOf("محادثة واقعية", "تدريب النطق", "تصحيح القواعد")
    val levels = listOf("A1", "A2", "B1", "B2", "C1", "C2")
    val locations = listOf("المطعم والمقهى", "السفر والمطارات", "بيئة العمل")

    var selectedMode by remember { mutableStateOf(modes.first()) }
    var selectedLevel by remember { mutableStateOf("B1") }
    var selectedLocation by remember { mutableStateOf(locations.first()) }
    var inputText by remember { mutableStateOf("") }
    var hadOnlineSession by remember { mutableStateOf(isOnline) }

    // Toast immediately if internet drops DURING an active chat session
    LaunchedEffect(isOnline) {
        if (isOnline) {
            hadOnlineSession = true
        } else if (hadOnlineSession) {
            Toast.makeText(
                context,
                "انقطع الاتصال - دون ماتيو يحتاج إلى الإنترنت",
                Toast.LENGTH_LONG
            ).show()
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Hero Header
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
                                text = "المدرب الذكي: دون ماتيو",
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = if (isOnline) "متصل الآن · تصحيح نحوي مباشر" else "غير متصل · يحتاج إلى الإنترنت",
                                style = MaterialTheme.typography.labelLarge,
                                color = if (isOnline) GoldPrimary else Color(0xFFFFB4B4),
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "يراجع استخدام ser/estar والتذكير والتأنيث وتصريف الأفعال وpor/para",
                                style = MaterialTheme.typography.bodyMedium,
                                color = CreamBackground.copy(alpha = 0.9f)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Image(
                            painter = painterResource(id = R.drawable.academy_emblem),
                            contentDescription = "HABLAMOS",
                            contentScale = ContentScale.Crop,
                            modifier = Modifier
                                .size(64.dp)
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
                                text = "تدريبك اليوم: ${progress.trainerSecondsToday}/120ث",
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
                                modifier = Modifier.padding(vertical = 11.dp, horizontal = 10.dp),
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
                                modifier = Modifier.padding(vertical = 11.dp, horizontal = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Icon(Icons.Rounded.Psychology, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("مراجعة المحفوظة", color = Color.White, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }

        // Offline Quiz & Practice row (ALWAYS works offline)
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

        // If NO INTERNET: Hide chat input completely & show required offline screen
        if (!isOnline) {
            item {
                Card(
                    shape = RoundedCornerShape(22.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.5.dp, RubyRed.copy(alpha = 0.55f)),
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
                            Icon(
                                imageVector = Icons.Rounded.WifiOff,
                                contentDescription = null,
                                tint = RubyRed,
                                modifier = Modifier.size(34.dp)
                            )
                        }
                        Spacer(Modifier.height(14.dp))
                        Text(
                            text = "دون ماتيو يحتاج إلى الإنترنت",
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.ExtraBold,
                            textAlign = TextAlign.Center
                        )
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = "يلزم الاتصال بالإنترنت لاستخدام المساعد الذكي - تحقق من اتصالك وحاول مجدداً",
                            style = MaterialTheme.typography.bodyLarge,
                            color = TextSecondary,
                            textAlign = TextAlign.Center
                        )
                        Spacer(Modifier.height(16.dp))
                        Button(
                            onClick = {
                                val ok = onRetryConnection()
                                if (!ok) {
                                    Toast.makeText(
                                        context,
                                        "لا يوجد اتصال بالإنترنت حالياً",
                                        Toast.LENGTH_SHORT
                                    ).show()
                                }
                            },
                            colors = ButtonDefaults.buttonColors(
                                containerColor = DarkGreen,
                                contentColor = GoldPrimary
                            ),
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Icon(Icons.Rounded.Refresh, contentDescription = null)
                            Spacer(Modifier.width(6.dp))
                            Text("إعادة المحاولة", fontWeight = FontWeight.Bold)
                        }
                        Spacer(Modifier.height(16.dp))
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = CreamSurfaceMuted,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(
                                modifier = Modifier.padding(14.dp),
                                horizontalAlignment = Alignment.CenterHorizontally
                            ) {
                                Text(
                                    text = "يمكنك متابعة الدروس والمفردات والجمل دون إنترنت",
                                    style = MaterialTheme.typography.labelLarge,
                                    color = DarkGreen,
                                    textAlign = TextAlign.Center
                                )
                                Spacer(Modifier.height(10.dp))
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    OutlinedButton(
                                        onClick = onOpenGrammar,
                                        border = BorderStroke(1.dp, DarkGreen),
                                        shape = RoundedCornerShape(10.dp),
                                        contentPadding = PaddingValues(horizontal = 6.dp, vertical = 6.dp),
                                        modifier = Modifier.weight(1f)
                                    ) {
                                        Icon(Icons.Rounded.School, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(15.dp))
                                        Spacer(Modifier.width(3.dp))
                                        Text("القواعد", color = DarkGreen, style = MaterialTheme.typography.labelMedium)
                                    }
                                    OutlinedButton(
                                        onClick = onOpenVocab,
                                        border = BorderStroke(1.dp, DarkGreen),
                                        shape = RoundedCornerShape(10.dp),
                                        contentPadding = PaddingValues(horizontal = 6.dp, vertical = 6.dp),
                                        modifier = Modifier.weight(1f)
                                    ) {
                                        Icon(Icons.Rounded.MenuBook, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(15.dp))
                                        Spacer(Modifier.width(3.dp))
                                        Text("المفردات", color = DarkGreen, style = MaterialTheme.typography.labelMedium)
                                    }
                                    OutlinedButton(
                                        onClick = onOpenSentences,
                                        border = BorderStroke(1.dp, DarkGreen),
                                        shape = RoundedCornerShape(10.dp),
                                        contentPadding = PaddingValues(horizontal = 6.dp, vertical = 6.dp),
                                        modifier = Modifier.weight(1f)
                                    ) {
                                        Icon(Icons.Rounded.FormatQuote, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(15.dp))
                                        Spacer(Modifier.width(3.dp))
                                        Text("الجمل", color = DarkGreen, style = MaterialTheme.typography.labelMedium)
                                    }
                                }
                            }
                        }
                    }
                }
            }
        } else {
            // ONLINE: Show full rule-based Don Mateo chat & correction engine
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

            items(messages, key = { it.id }) { msg ->
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = if (msg.isTutor) Color.White else DarkGreen),
                    border = BorderStroke(
                        1.dp,
                        when {
                            msg.hasError -> RubyRed.copy(alpha = 0.5f)
                            msg.isTutor -> GoldPrimary.copy(alpha = 0.65f)
                            else -> DarkGreen
                        }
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
                                text = if (msg.isTutor) "دون ماتيو · ${msg.timestampLabel}" else "أنت · ${msg.timestampLabel}",
                                style = MaterialTheme.typography.labelMedium,
                                color = if (msg.isTutor) TextSecondary else GoldSoft
                            )
                            if (msg.isTutor) {
                                IconButton(
                                    onClick = { onSpeak(msg.correctedEs.ifBlank { msg.textEs }, 0.9f) },
                                    modifier = Modifier.size(28.dp)
                                ) {
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = "نطق", tint = DarkGreen, modifier = Modifier.size(18.dp))
                                }
                            }
                        }
                        if (msg.hasError && msg.ruleTitleAr.isNotBlank()) {
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "تصحيح: ${msg.ruleTitleAr}",
                                style = MaterialTheme.typography.labelLarge,
                                color = RubyRed,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        Spacer(Modifier.height(6.dp))
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = if (msg.isTutor) CreamSurfaceMuted else DarkGreenSurface,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                androidx.compose.runtime.CompositionLocalProvider(
                                    androidx.compose.ui.platform.LocalLayoutDirection provides androidx.compose.ui.unit.LayoutDirection.Ltr
                                ) {
                                    Text(
                                        text = msg.textEs,
                                        style = MaterialTheme.typography.bodyLarge.copy(
                                            textAlign = TextAlign.Left
                                        ),
                                        color = if (msg.isTutor) DarkGreen else Color.White,
                                        fontWeight = FontWeight.SemiBold,
                                        modifier = Modifier.fillMaxWidth()
                                    )
                                }
                                Spacer(Modifier.height(8.dp))
                                Text(
                                    text = msg.textAr,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = if (msg.isTutor) TextSecondary else GoldSoft,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                        }
                        if (msg.isTutor && msg.linkedLessonId.isNotBlank() && msg.linkedLessonNumber > 0) {
                            Spacer(Modifier.height(10.dp))
                            Button(
                                onClick = { onOpenLesson(msg.linkedLessonId) },
                                colors = ButtonDefaults.buttonColors(
                                    containerColor = DarkGreen,
                                    contentColor = GoldPrimary
                                ),
                                shape = RoundedCornerShape(12.dp),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Text(
                                    text = "📖 افتح الدرس رقم ${msg.linkedLessonNumber} مباشرة",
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
                        placeholder = { Text("اكتب جملتك بالإسبانية للتصحيح...") },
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
                            .background(
                                if (isOnline && inputText.isNotBlank()) DarkGreen else Color.Gray,
                                RoundedCornerShape(14.dp)
                            )
                            .clickable(enabled = isOnline && inputText.isNotBlank()) {
                                val sent = onSendPrompt(selectedMode, selectedLevel, selectedLocation, inputText)
                                if (sent) {
                                    inputText = ""
                                } else {
                                    Toast.makeText(
                                        context,
                                        "انقطع الاتصال - دون ماتيو يحتاج إلى الإنترنت",
                                        Toast.LENGTH_LONG
                                    ).show()
                                }
                            },
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.AutoMirrored.Rounded.Send, contentDescription = "إرسال", tint = GoldPrimary)
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
