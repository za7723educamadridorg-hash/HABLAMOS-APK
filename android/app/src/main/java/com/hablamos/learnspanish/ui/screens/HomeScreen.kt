package com.hablamos.learnspanish.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.AutoAwesome
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.CollectionsBookmark
import androidx.compose.material.icons.rounded.FormatQuote
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.LocalLibrary
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material.icons.rounded.Timer
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.hablamos.learnspanish.data.AnnouncementItem
import com.hablamos.learnspanish.data.AnnouncementsConfig
import com.hablamos.learnspanish.data.ProgressSnapshot
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.CreamSurfaceMuted
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.DarkGreenSurface
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.RoyalNavySoft
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.RubyRedLight
import com.hablamos.learnspanish.ui.theme.RubyRedSoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun HomeScreen(
    progress: ProgressSnapshot,
    wordOfDay: com.hablamos.learnspanish.database.VocabWordEntity?,
    announcements: List<AnnouncementItem>,
    hasUnreadAnnouncements: Boolean,
    appLanguage: String,
    onMarkAnnouncementsRead: () -> Unit,
    onOpenPacks: () -> Unit,
    onOpenLibrary: () -> Unit,
    onOpenSavedVocab: () -> Unit,
    onOpenSentences: () -> Unit,
    onOpenGrammar: () -> Unit,
    onOpenVocab: () -> Unit,
    onOpenTrainer: () -> Unit,
    onOpenMyCenter: () -> Unit,
    onSpeak: (String, Float) -> Unit
) {
    val isDefaultName = progress.userName.isBlank() || progress.userName == "طالب الأكاديمية"
    val greetingTitle = if (isDefaultName) "¡Bienvenido a la Excelencia!" else "Hola, ${progress.userName.substringBefore(" ")}!"
    val goalRatio = if (progress.dailyGoalMinutes <= 0) 0f else
        (progress.dailyCompletedMinutes.toFloat() / progress.dailyGoalMinutes.toFloat()).coerceIn(0f, 1f)
    var showAnnouncementsDialog by remember { mutableStateOf(false) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // 0. Small Manual Admin Announcement Banner (shown ONLY if announcements list is non-empty)
        if (announcements.isNotEmpty()) {
            item {
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = GoldSoft.copy(alpha = 0.72f),
                    border = BorderStroke(1.dp, GoldPrimary),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            showAnnouncementsDialog = true
                            onMarkAnnouncementsRead()
                        }
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Text(
                                text = "📢 إعلان من الإدارة",
                                style = MaterialTheme.typography.titleSmall,
                                color = DarkGreen,
                                fontWeight = FontWeight.Bold
                            )
                            if (hasUnreadAnnouncements) {
                                Box(
                                    modifier = Modifier
                                        .size(9.dp)
                                        .background(RubyRed, CircleShape)
                                )
                            }
                        }
                        Text(
                            text = "عرض",
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        // 1. Dynamic Profile Hero Card (Real data from Room)
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = DarkGreen),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.5f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onOpenMyCenter)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(
                            Brush.verticalGradient(listOf(DarkGreenSurface, DarkGreen))
                        )
                        .padding(18.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = greetingTitle,
                                style = MaterialTheme.typography.headlineLarge,
                                color = GoldPrimary,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "رصيدك ${progress.learnedWordsCount} مفردة متعلمة · ${progress.totalXp} XP · ${progress.streakDays} أيام متواصلة · هدف اليوم ${progress.dailyCompletedMinutes}/${progress.dailyGoalMinutes} دقيقة",
                                style = MaterialTheme.typography.bodyMedium,
                                color = CreamBackground.copy(alpha = 0.92f),
                                lineHeight = 20.sp
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        HomeMiniStat(
                            icon = Icons.Rounded.Star,
                            value = "${progress.totalXp} XP",
                            label = "النقاط",
                            modifier = Modifier.weight(1f)
                        )
                        HomeMiniStat(
                            icon = Icons.Rounded.LocalFireDepartment,
                            value = "${progress.streakDays} أيام",
                            label = "متواصلة",
                            modifier = Modifier.weight(1f)
                        )
                        HomeMiniStat(
                            icon = Icons.Rounded.Timer,
                            value = "${progress.dailyCompletedMinutes}/${progress.dailyGoalMinutes}",
                            label = "دقيقة اليوم",
                            modifier = Modifier.weight(1f)
                        )
                    }

                    Spacer(Modifier.height(12.dp))

                    LinearProgressIndicator(
                        progress = { goalRatio },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(7.dp)
                            .clip(RoundedCornerShape(6.dp)),
                        color = GoldPrimary,
                        trackColor = Color.White.copy(alpha = 0.16f)
                    )
                }
            }
        }

        // Dynamic Palabra del Día card (rotated by calendar day)
        if (wordOfDay != null) {
            item {
                Card(
                    shape = RoundedCornerShape(22.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                    elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onSpeak(wordOfDay.spanish, 0.9f) }
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "PALABRA DEL DÍA · كلمة اليوم",
                                style = MaterialTheme.typography.labelMedium,
                                color = GoldDark,
                                fontWeight = FontWeight.Bold
                            )
                            CefrBadge(level = wordOfDay.level)
                        }
                        Spacer(Modifier.height(8.dp))
                        Text(
                            text = wordOfDay.spanish,
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.ExtraBold
                        )
                        if (wordOfDay.phonetic.isNotBlank()) {
                            Text(
                                text = "/${wordOfDay.phonetic}/",
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                        Text(
                            text = wordOfDay.arabic,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        if (wordOfDay.exampleEs.isNotBlank()) {
                            Spacer(Modifier.height(8.dp))
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = CreamSurfaceMuted,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(10.dp)) {
                                    Text(wordOfDay.exampleEs, style = MaterialTheme.typography.bodyMedium, color = DarkGreen, fontWeight = FontWeight.SemiBold)
                                    if (wordOfDay.exampleAr.isNotBlank()) {
                                        Text(wordOfDay.exampleAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // 2. Dark Blue Packs Section Card
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = RoyalNavy),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onOpenPacks)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.horizontalGradient(listOf(RoyalNavy, RoyalNavySoft)))
                        .padding(18.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(44.dp)
                                .background(GoldPrimary.copy(alpha = 0.2f), RoundedCornerShape(12.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.CollectionsBookmark,
                                contentDescription = null,
                                tint = GoldPrimary,
                                modifier = Modifier.size(24.dp)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "الباقات التعليمية السبع",
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "مجانية 100% (0€) · 7 باقات · 140 درساً · A1-C2",
                                style = MaterialTheme.typography.bodyMedium,
                                color = GoldSoft
                            )
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    Button(
                        onClick = onOpenPacks,
                        colors = ButtonDefaults.buttonColors(
                            containerColor = GoldPrimary,
                            contentColor = DarkGreen
                        ),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = "استكشف الباقات السبع",
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        // 3. BIBLIOTECA DE LECTURA Card (Red button + Saved Vocab button)
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, RubyRed.copy(alpha = 0.35f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(44.dp)
                                .background(RubyRedSoft, RoundedCornerShape(12.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.LocalLibrary,
                                contentDescription = null,
                                tint = RubyRed,
                                modifier = Modifier.size(24.dp)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "BIBLIOTECA DE LECTURA",
                                style = MaterialTheme.typography.labelMedium,
                                color = RubyRed,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "مكتبة القراءة",
                                style = MaterialTheme.typography.titleLarge,
                                color = DarkGreen,
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = "اكتشف قصصاً ونصوصاً إسبانية أصيلة من A1 إلى C2",
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(14.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Button(
                            onClick = onOpenLibrary,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = RubyRedLight,
                                contentColor = Color.White
                            ),
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier.weight(1f)
                        ) {
                            Text(text = "المكتبة", fontWeight = FontWeight.Bold)
                        }
                        OutlinedButton(
                            onClick = onOpenSavedVocab,
                            border = BorderStroke(1.dp, DarkGreen),
                            shape = RoundedCornerShape(12.dp),
                            modifier = Modifier.weight(1.3f)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Bookmark,
                                contentDescription = null,
                                tint = DarkGreen,
                                modifier = Modifier.size(16.dp)
                            )
                            Spacer(Modifier.width(4.dp))
                            Text(
                                text = "المفردات المحفوظة (${progress.savedVocabCount})",
                                color = DarkGreen,
                                fontWeight = FontWeight.SemiBold,
                                maxLines = 1
                            )
                        }
                    }
                }
            }
        }

        // 5. موسوعة الجمل والتراكيب الأكاديمية
        item {
            HomeFeatureTile(
                icon = Icons.Rounded.FormatQuote,
                iconBg = DarkGreenSoftBg,
                iconTint = DarkGreen,
                title = "موسوعة الجمل والتراكيب الأكاديمية",
                subtitle = "11 جملة حقيقية · النطق المتعدد السرعات · تحليل البناء",
                onClick = onOpenSentences
            )
        }

        // 6. أكاديمية القواعد (A1-C2)
        item {
            HomeFeatureTile(
                icon = Icons.Rounded.School,
                iconBg = GoldSoft,
                iconTint = GoldDark,
                title = "أكاديمية القواعد (A1-C2)",
                subtitle = "140 درساً · شرح عربي واضح · أمثلة واختبارات عشوائية (${progress.completedLessons}/${progress.totalLessons})",
                onClick = onOpenGrammar
            )
        }

        // Quick row: Vocabulary + Smart Trainer
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    modifier = Modifier
                        .weight(1f)
                        .clickable(onClick = onOpenVocab)
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Icon(Icons.Rounded.MenuBook, contentDescription = null, tint = DarkGreen)
                        Spacer(Modifier.height(6.dp))
                        Text("المفردات", style = MaterialTheme.typography.titleMedium, color = DarkGreen)
                        Text("${progress.totalVocab} كلمة", style = MaterialTheme.typography.bodyMedium)
                    }
                }
                Card(
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(containerColor = DarkGreen),
                    border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.5f)),
                    modifier = Modifier
                        .weight(1f)
                        .clickable(onClick = onOpenTrainer)
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Icon(Icons.Rounded.AutoAwesome, contentDescription = null, tint = GoldPrimary)
                        Spacer(Modifier.height(6.dp))
                        Text("المدرب الذكي", style = MaterialTheme.typography.titleMedium, color = Color.White)
                        Text("دون ماتيو 2.0", style = MaterialTheme.typography.bodyMedium, color = GoldSoft)
                    }
                }
            }
        }

        item { Spacer(Modifier.height(12.dp)) }
    }

    if (showAnnouncementsDialog) {
        val footerText = AnnouncementsConfig.automaticFooter(appLanguage)
        AlertDialog(
            onDismissRequest = { showAnnouncementsDialog = false },
            containerColor = Color.White,
            title = {
                Text(
                    text = "📢 إعلانات الإدارة",
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold
                )
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    announcements.forEach { ann ->
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = CreamBackground,
                            border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(14.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = ann.title,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = DarkGreen,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Text(
                                        text = ann.date,
                                        style = MaterialTheme.typography.labelSmall,
                                        color = GoldDark
                                    )
                                }
                                Spacer(Modifier.height(6.dp))
                                Text(
                                    text = ann.message,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = DarkGreen
                                )
                                Spacer(Modifier.height(10.dp))
                                Text(
                                    text = footerText,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.Bold,
                                    textAlign = TextAlign.Center,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showAnnouncementsDialog = false }) {
                    Text("إغلاق", color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            }
        )
    }
}

private val DarkGreenSoftBg = Color(0xFFE7F0EC)

@Composable
private fun HomeMiniStat(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    value: String,
    label: String,
    modifier: Modifier = Modifier
) {
    Surface(
        shape = RoundedCornerShape(12.dp),
        color = Color.White.copy(alpha = 0.1f),
        border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.3f)),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier.padding(vertical = 8.dp, horizontal = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Icon(icon, contentDescription = null, tint = GoldPrimary, modifier = Modifier.size(16.dp))
            Spacer(Modifier.height(2.dp))
            Text(
                text = value,
                style = MaterialTheme.typography.labelLarge,
                color = Color.White,
                fontWeight = FontWeight.Bold,
                maxLines = 1
            )
            Text(
                text = label,
                style = MaterialTheme.typography.labelMedium,
                color = CreamBackground.copy(alpha = 0.75f),
                maxLines = 1
            )
        }
    }
}

@Composable
private fun HomeFeatureTile(
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    iconBg: Color,
    iconTint: Color,
    title: String,
    subtitle: String,
    onClick: () -> Unit
) {
    Card(
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(46.dp)
                    .background(iconBg, RoundedCornerShape(14.dp)),
                contentAlignment = Alignment.Center
            ) {
                Icon(icon, contentDescription = null, tint = iconTint, modifier = Modifier.size(24.dp))
            }
            Spacer(Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreen,
                    fontWeight = FontWeight.Bold
                )
                Spacer(Modifier.height(3.dp))
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextSecondary
                )
            }
        }
    }
}
