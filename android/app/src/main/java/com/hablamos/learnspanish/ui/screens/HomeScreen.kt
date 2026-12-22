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
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.CollectionsBookmark
import androidx.compose.material.icons.rounded.MenuBook
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.TrendingUp
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material.icons.rounded.Workspaces
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.hablamos.learnspanish.data.AnnouncementItem
import com.hablamos.learnspanish.data.AnnouncementsConfig
import com.hablamos.learnspanish.data.LibraryVocabItem
import com.hablamos.learnspanish.data.ProgressSnapshot
import com.hablamos.learnspanish.ui.theme.AppStrings
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.CreamSurfaceMuted
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.DarkGreenLight
import com.hablamos.learnspanish.ui.theme.DarkGreenMid
import com.hablamos.learnspanish.ui.theme.DarkGreenSoft
import com.hablamos.learnspanish.ui.theme.EmeraldGradientBrush
import com.hablamos.learnspanish.ui.theme.GoldBright
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.RubyRed
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun HomeScreen(
    strings: AppStrings,
    userName: String,
    userLevel: String,
    progress: ProgressSnapshot,
    wordOfDay: LibraryVocabItem?,
    announcements: List<AnnouncementItem>,
    hasUnreadAnnouncements: Boolean,
    appLanguage: String,
    onMarkAnnouncementsRead: () -> Unit,
    onOpenTrainer: () -> Unit,
    onContinueLearning: () -> Unit,
    onOpenPackages: () -> Unit,
    onSpeak: (String, Float) -> Unit
) {
    val cleanName = userName.trim().substringBefore(" ")
    val greeting = if (cleanName.isNotBlank()) "Hola, $cleanName!" else "Hola!"
    val goalRatio = if (progress.dailyGoalMinutes <= 0) 0f else
        (progress.dailyCompletedMinutes.toFloat() / progress.dailyGoalMinutes.toFloat()).coerceIn(0f, 1f)
    val totalLibraryWords = 900
    val masteredCount = progress.masteredVocab
    val inProgressCount = progress.savedVocabCount
    val activationIndex = ((masteredCount * 100f) / totalLibraryWords.toFloat()).toInt().coerceIn(0, 100)

    var showAnnouncementsDialog by remember { mutableStateOf(false) }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Optional manual announcement banner — SHOWN ONLY IF list is NOT empty
        if (announcements.isNotEmpty()) {
            item {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = GoldSoft,
                    border = BorderStroke(1.dp, GoldPrimary),
                    shadowElevation = 4.dp,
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
                            .padding(horizontal = 16.dp, vertical = 12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            modifier = Modifier.weight(1f)
                        ) {
                            Text(
                                text = strings.announcementBanner,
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
                            text = strings.viewLabel,
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark
                        )
                    }
                }
            }
        }

        // 1. Hero Welcome + Daily Goal (Single Greeting — ZERO duplicates)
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
                        .padding(20.dp)
                ) {
                    Text(
                        text = greeting,
                        style = MaterialTheme.typography.headlineLarge,
                        color = GoldBright,
                        fontWeight = FontWeight.ExtraBold
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = strings.heroBienvenido,
                        style = MaterialTheme.typography.titleLarge,
                        color = Color.White,
                        fontWeight = FontWeight.Bold
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(
                        text = strings.heroSub,
                        style = MaterialTheme.typography.bodyMedium,
                        color = Color.White.copy(alpha = 0.88f)
                    )

                    Spacer(Modifier.height(16.dp))

                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = Color.White.copy(alpha = 0.12f),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(14.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = strings.dailyGoalTitle,
                                    style = MaterialTheme.typography.labelLarge,
                                    color = Color.White
                                )
                                Text(
                                    text = strings.dailyGoalMinutesFmt(
                                        progress.dailyCompletedMinutes,
                                        progress.dailyGoalMinutes
                                    ),
                                    style = MaterialTheme.typography.labelLarge,
                                    color = GoldBright
                                )
                            }
                            Spacer(Modifier.height(8.dp))
                            LinearProgressIndicator(
                                progress = { goalRatio },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(8.dp)
                                    .clip(RoundedCornerShape(8.dp)),
                                color = GoldBright,
                                trackColor = Color.White.copy(alpha = 0.2f)
                            )
                        }
                    }
                }
            }
        }

        // 2. Real 4-Stats Grid (Activation Index, Mastered, In Progress, Active Vocab)
        item {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    HomeStatCard(
                        icon = Icons.Rounded.TrendingUp,
                        value = "$activationIndex%",
                        label = strings.statActivationIndex,
                        tint = DarkGreenMid,
                        modifier = Modifier.weight(1f)
                    )
                    HomeStatCard(
                        icon = Icons.Rounded.CheckCircle,
                        value = "$masteredCount",
                        label = strings.statMasteredWords,
                        tint = GoldDark,
                        modifier = Modifier.weight(1f)
                    )
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    HomeStatCard(
                        icon = Icons.Rounded.Workspaces,
                        value = "$inProgressCount",
                        label = strings.statInProgress,
                        tint = DarkGreenLight,
                        modifier = Modifier.weight(1f)
                    )
                    HomeStatCard(
                        icon = Icons.Rounded.MenuBook,
                        value = "$totalLibraryWords",
                        label = strings.statActiveVocab,
                        tint = DarkGreen,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }

        // 3. Don Mateo Smart Teacher Card
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.55f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onOpenTrainer)
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(48.dp)
                                .background(DarkGreenSoft, RoundedCornerShape(16.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.AutoAwesome,
                                contentDescription = null,
                                tint = DarkGreen,
                                modifier = Modifier.size(26.dp)
                            )
                        }
                        Spacer(Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = strings.donMateoTitle,
                                style = MaterialTheme.typography.titleLarge,
                                color = DarkGreen,
                                fontWeight = FontWeight.Bold
                            )
                            Spacer(Modifier.height(2.dp))
                            Text(
                                text = strings.donMateoSubtitle,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(EmeraldGradientBrush)
                            .clickable(onClick = onOpenTrainer)
                            .padding(vertical = 12.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = strings.donMateoBtn,
                            color = GoldBright,
                            style = MaterialTheme.typography.labelLarge
                        )
                    }
                }
            }
        }

        // 4. Continue Learning Card
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onContinueLearning)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(18.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .background(GoldSoft, RoundedCornerShape(16.dp)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.PlayArrow,
                            contentDescription = null,
                            tint = GoldDark,
                            modifier = Modifier.size(28.dp)
                        )
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = strings.continueLearningTitle,
                            style = MaterialTheme.typography.titleMedium,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = strings.continueLearningSub(userLevel),
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                    }
                    Spacer(Modifier.width(8.dp))
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = DarkGreen,
                        modifier = Modifier.clickable(onClick = onContinueLearning)
                    ) {
                        Text(
                            text = strings.continueBtn,
                            color = GoldBright,
                            style = MaterialTheme.typography.labelLarge,
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 9.dp)
                        )
                    }
                }
            }
        }

        // 5. Word of the Day (PALABRA DEL DÍA)
        if (wordOfDay != null) {
            item {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    border = BorderStroke(1.dp, CreamBorder),
                    elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(18.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = strings.wordOfDayLabel,
                                style = MaterialTheme.typography.labelLarge,
                                color = GoldDark
                            )
                            CefrBadge(level = wordOfDay.level)
                        }
                        Spacer(Modifier.height(10.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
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
                                Spacer(Modifier.height(4.dp))
                                Text(
                                    text = wordOfDay.arabic,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = DarkGreenMid,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                            Surface(
                                shape = CircleShape,
                                color = DarkGreenSoft,
                                modifier = Modifier
                                    .size(44.dp)
                                    .clickable { onSpeak(wordOfDay.spanish, 0.9f) }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Icon(
                                        imageVector = Icons.Rounded.VolumeUp,
                                        contentDescription = strings.listenLabel,
                                        tint = DarkGreen,
                                        modifier = Modifier.size(22.dp)
                                    )
                                }
                            }
                        }
                        if (wordOfDay.exampleEs.isNotBlank()) {
                            Spacer(Modifier.height(12.dp))
                            Surface(
                                shape = RoundedCornerShape(14.dp),
                                color = CreamSurfaceMuted,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(12.dp)) {
                                    Text(
                                        text = wordOfDay.exampleEs,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = DarkGreen,
                                        fontWeight = FontWeight.SemiBold
                                    )
                                    if (wordOfDay.exampleAr.isNotBlank()) {
                                        Spacer(Modifier.height(2.dp))
                                        Text(
                                            text = wordOfDay.exampleAr,
                                            style = MaterialTheme.typography.bodyMedium,
                                            color = TextSecondary
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // 6. ONE small "Discover Packages" card
        item {
            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = GoldSoft),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 4.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable(onClick = onOpenPackages)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.CollectionsBookmark,
                            contentDescription = null,
                            tint = DarkGreen,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(Modifier.width(10.dp))
                        Column {
                            Text(
                                text = strings.discoverPackagesTitle,
                                style = MaterialTheme.typography.titleMedium,
                                color = DarkGreen,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = strings.discoverPackagesSub,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary
                            )
                        }
                    }
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = strings.discoverPackagesBtn,
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldDark
                    )
                }
            }
        }

        item { Spacer(Modifier.height(8.dp)) }
    }

    if (showAnnouncementsDialog) {
        val footerText = AnnouncementsConfig.automaticFooter(appLanguage)
        AlertDialog(
            onDismissRequest = { showAnnouncementsDialog = false },
            containerColor = Color.White,
            title = {
                Text(
                    text = strings.announcementsDialogTitle,
                    color = DarkGreen,
                    fontWeight = FontWeight.ExtraBold
                )
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    announcements.forEach { ann ->
                        Surface(
                            shape = RoundedCornerShape(16.dp),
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
                    Text(strings.closeLabel, color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            }
        )
    }
}

@Composable
private fun HomeStatCard(
    icon: ImageVector,
    value: String,
    label: String,
    tint: Color,
    modifier: Modifier = Modifier
) {
    Card(
        shape = RoundedCornerShape(24.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
        modifier = modifier
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Box(
                modifier = Modifier
                    .size(36.dp)
                    .background(DarkGreenSoft, RoundedCornerShape(12.dp)),
                contentAlignment = Alignment.Center
            ) {
                Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(20.dp))
            }
            Spacer(Modifier.height(10.dp))
            Text(
                text = value,
                style = MaterialTheme.typography.headlineMedium,
                color = DarkGreen,
                fontWeight = FontWeight.ExtraBold
            )
            Spacer(Modifier.height(2.dp))
            Text(
                text = label,
                style = MaterialTheme.typography.bodyMedium,
                color = TextSecondary
            )
        }
    }
}
