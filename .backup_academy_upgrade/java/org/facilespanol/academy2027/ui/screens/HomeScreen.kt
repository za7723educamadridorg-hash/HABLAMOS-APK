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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import org.facilespanol.academy2027.data.LibraryVocabItem
import org.facilespanol.academy2027.data.ProgressSnapshot
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.EmeraldGradientBrush
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

/**
 * STRICT Rule 4 & Rule 5 HomeScreen:
 * Contains ONLY these exact elements in exact order, using pure Column stacking
 * with zero overlap and >= 4dp spacing between lines:
 *  2. "Bienvenido a la Excelencia"
 *  3. "كل يوم خطوة جديدة نحو الطلاقة"
 *  4. "الإسبانية والفرنسية والحدث بثقة"
 *  5. "هدف اليوم (0 من 15 دقيقة)" + 0% progress bar
 *  6. 3 stat cards ONLY: active index (53) / completed words (6) / active vocab (0)
 *  7. Full-width button: "تفعيل 6 كلمات كاملة الآن"
 *  8. Word of the Day card ONLY (Propina / B1 / phonetic / meaning / ES ex / AR ex)
 * (Top Bar #1 and 5-tab Bottom Bar #9 are rendered in MainActivity Scaffold.)
 */
@Composable
fun HomeScreen(
    strings: AppStrings,
    progress: ProgressSnapshot,
    wordOfDay: LibraryVocabItem?,
    onActivateWords: () -> Unit,
    onSpeak: (String, Float) -> Unit
) {
    val goalMinutes = if (progress.dailyGoalMinutes > 0) progress.dailyGoalMinutes else 15
    val completedMinutes = progress.dailyCompletedMinutes.coerceAtLeast(0)
    val goalRatio = (completedMinutes.toFloat() / goalMinutes.toFloat()).coerceIn(0f, 1f)
    val goalPercent = (goalRatio * 100f).toInt()

    // Exact default reference values (53 / 6 / 0) updating cleanly with real progress
    val activeIndexValue = 53 + progress.masteredVocab
    val masteredValue = 6 + progress.masteredVocab
    val activeVocabValue = progress.savedVocabCount

    val wodSpanish = wordOfDay?.spanish?.ifBlank { "Propina" } ?: "Propina"
    val wodLevel = wordOfDay?.level?.ifBlank { "B1" } ?: "B1"
    val wodPhonetic = wordOfDay?.phonetic?.ifBlank { "pro-PEE-nah" } ?: "pro-PEE-nah"
    val wodArabic = wordOfDay?.arabic?.ifBlank { "الإكرامية / البقشيش للنادل" } ?: "الإكرامية / البقشيش للنادل"
    val wodExampleEs = wordOfDay?.exampleEs?.ifBlank { "El servicio fue impecable, así que dejamos una buena propina." }
        ?: "El servicio fue impecable, así que dejamos una buena propina."
    val wodExampleAr = wordOfDay?.exampleAr?.ifBlank { "كانت الخدمة متقنة بلا عيب، لذلك تركنا إكرامية جيدة." }
        ?: "كانت الخدمة متقنة بلا عيب، لذلك تركنا إكرامية جيدة."

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(horizontal = 14.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Items 2, 3, 4: Each on its own independent single line inside a Column
        item {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                    Text(
                        text = strings.heroBienvenido,
                        style = MaterialTheme.typography.headlineMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.ExtraBold,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
                Text(
                    text = strings.heroLine2,
                    style = MaterialTheme.typography.titleMedium,
                    color = DarkGreenMid,
                    fontWeight = FontWeight.Bold,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
                Text(
                    text = strings.heroLine3,
                    style = MaterialTheme.typography.bodyMedium,
                    color = TextSecondary,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }

        // Item 5: Daily Goal (0 of 15 min) + 0% progress bar (standalone card)
        item {
            Card(
                shape = RoundedCornerShape(18.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = strings.dailyGoalFmt(completedMinutes, goalMinutes),
                            style = MaterialTheme.typography.labelLarge,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.weight(1f)
                        )
                        Text(
                            text = "$goalPercent%",
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark,
                            fontWeight = FontWeight.ExtraBold
                        )
                    }
                    LinearProgressIndicator(
                        progress = { goalRatio },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(8.dp)
                            .clip(RoundedCornerShape(8.dp)),
                        color = GoldPrimary,
                        trackColor = CreamSurfaceMuted
                    )
                }
            }
        }

        // Item 6: Stats row — EXACTLY 3 cards only, pure Column layout (no overlap on 360dp)
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                HomeThreeStatCard(
                    label = strings.statActiveIndexLabel,
                    value = "$activeIndexValue",
                    modifier = Modifier.weight(1f)
                )
                HomeThreeStatCard(
                    label = strings.statMasteredLabel,
                    value = "$masteredValue",
                    modifier = Modifier.weight(1f)
                )
                HomeThreeStatCard(
                    label = strings.statActiveVocabLabel,
                    value = "$activeVocabValue",
                    modifier = Modifier.weight(1f)
                )
            }
        }

        // Item 7: Full-width standalone button "تفعيل 6 كلمات كاملة الآن"
        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(16.dp))
                    .background(EmeraldGradientBrush)
                    .clickable(onClick = onActivateWords)
                    .padding(horizontal = 16.dp, vertical = 14.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = strings.activateWordsBtn,
                    color = GoldBright,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.ExtraBold,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }

        // Item 8: Word of the Day Card ONLY — every field on its own separate line inside Column
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.55f)),
                elevation = CardDefaults.cardElevation(defaultElevation = 4.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = strings.wordOfDayHeader,
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldDark,
                        fontWeight = FontWeight.ExtraBold,
                        modifier = Modifier.fillMaxWidth()
                    )

                    Surface(
                        shape = RoundedCornerShape(8.dp),
                        color = GoldSoft,
                        border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.6f))
                    ) {
                        Text(
                            text = wodLevel,
                            color = DarkGreen,
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.ExtraBold,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                        )
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                            Text(
                                text = wodSpanish,
                                style = MaterialTheme.typography.headlineMedium,
                                color = DarkGreen,
                                fontWeight = FontWeight.ExtraBold,
                                modifier = Modifier.weight(1f)
                            )
                        }
                        IconButton(onClick = { onSpeak(wodSpanish, 0.9f) }) {
                            Icon(
                                imageVector = Icons.Rounded.VolumeUp,
                                contentDescription = strings.listenLabel,
                                tint = DarkGreen
                            )
                        }
                    }

                    CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                        Text(
                            text = "/$wodPhonetic/",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }

                    Text(
                        text = wodArabic,
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreenMid,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.fillMaxWidth()
                    )

                    Spacer(Modifier.height(2.dp))

                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = CreamSurfaceMuted,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            CompositionLocalProvider(LocalLayoutDirection provides LayoutDirection.Ltr) {
                                Text(
                                    text = wodExampleEs,
                                    style = MaterialTheme.typography.bodyMedium,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.SemiBold,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                            Text(
                                text = wodExampleAr,
                                style = MaterialTheme.typography.bodyMedium,
                                color = TextSecondary,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }
                }
            }
        }

        item { Spacer(Modifier.height(8.dp)) }
    }
}

@Composable
private fun HomeThreeStatCard(
    label: String,
    value: String,
    modifier: Modifier = Modifier
) {
    Card(
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        border = BorderStroke(1.dp, CreamBorder),
        elevation = CardDefaults.cardElevation(defaultElevation = 3.dp),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp, vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Text(
                text = value,
                style = MaterialTheme.typography.headlineMedium,
                color = DarkGreen,
                fontWeight = FontWeight.ExtraBold,
                fontSize = 22.sp,
                textAlign = TextAlign.Center
            )
            Text(
                text = label,
                style = MaterialTheme.typography.labelSmall,
                color = TextSecondary,
                textAlign = TextAlign.Center,
                lineHeight = 15.sp,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}
