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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CollectionsBookmark
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.hablamos.learnspanish.data.PackItem
import com.hablamos.learnspanish.ui.theme.CreamBackground
import com.hablamos.learnspanish.ui.theme.CreamBorder
import com.hablamos.learnspanish.ui.theme.DarkGreen
import com.hablamos.learnspanish.ui.theme.GoldDark
import com.hablamos.learnspanish.ui.theme.GoldPrimary
import com.hablamos.learnspanish.ui.theme.GoldSoft
import com.hablamos.learnspanish.ui.theme.RoyalNavy
import com.hablamos.learnspanish.ui.theme.RoyalNavySoft
import com.hablamos.learnspanish.ui.theme.TextSecondary

@Composable
fun PacksScreen(
    packs: List<PackItem>,
    onBackHome: () -> Unit,
    onOpenPack: (String) -> Unit
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Royal Navy Hero Header
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = RoyalNavy),
                border = BorderStroke(1.dp, GoldPrimary.copy(alpha = 0.65f)),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(RoyalNavy, RoyalNavySoft)))
                        .padding(18.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                            Box(
                                modifier = Modifier
                                    .size(44.dp)
                                    .background(GoldPrimary.copy(alpha = 0.2f), RoundedCornerShape(12.dp)),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(Icons.Rounded.CollectionsBookmark, contentDescription = null, tint = GoldPrimary)
                            }
                            Spacer(Modifier.width(10.dp))
                            Text(
                                text = "الباقات التعليمية السبع الشاملة",
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.Bold
                            )
                        }
                        BackToHomeButton(onClick = onBackHome)
                    }
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = "مجانية 100% (0€) · 7 باقات · 140 درساً · A1-C2",
                        style = MaterialTheme.typography.labelLarge,
                        color = GoldPrimary
                    )
                    Spacer(Modifier.height(4.dp))
                    Text(
                        text = "كل باقة تحتوي على 20 درساً كاملاً مع أمثلة حوارية ومفردات واختبارات عشوائية دون إنترنت.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = Color.White.copy(alpha = 0.85f)
                    )
                }
            }
        }

        items(packs, key = { it.id }) { pack ->
            val ratio = if (pack.lessonCount == 0) 0f else
                (pack.completedCount.toFloat() / pack.lessonCount.toFloat()).coerceIn(0f, 1f)

            Card(
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (pack.orderIndex == 1) RoyalNavy.copy(alpha = 0.45f) else CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onOpenPack(pack.id) }
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = GoldSoft,
                                modifier = Modifier.size(42.dp)
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Text(pack.iconEmoji, fontSize = 20.sp)
                                }
                            }
                            Spacer(Modifier.width(12.dp))
                            Column {
                                Text(
                                    text = pack.titleEs,
                                    style = MaterialTheme.typography.titleLarge,
                                    color = RoyalNavy,
                                    fontWeight = FontWeight.Bold
                                )
                                Text(
                                    text = pack.titleAr,
                                    style = MaterialTheme.typography.titleMedium,
                                    color = DarkGreen
                                )
                            }
                        }
                        CefrBadge(level = pack.cefrRange)
                    }

                    Spacer(Modifier.height(8.dp))
                    Text(
                        text = pack.descriptionAr,
                        style = MaterialTheme.typography.bodyMedium,
                        color = TextSecondary
                    )
                    Spacer(Modifier.height(10.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "${pack.lessonCount} درساً · مجانية 0€",
                            style = MaterialTheme.typography.labelMedium,
                            color = GoldDark,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            text = "${pack.completedCount}/${pack.lessonCount} مكتمل",
                            style = MaterialTheme.typography.labelMedium,
                            color = RoyalNavy,
                            fontWeight = FontWeight.Bold
                        )
                    }
                    Spacer(Modifier.height(6.dp))
                    LinearProgressIndicator(
                        progress = { ratio },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .clip(RoundedCornerShape(4.dp)),
                        color = RoyalNavy,
                        trackColor = CreamBackground
                    )
                }
            }
        }

        item { Spacer(Modifier.height(12.dp)) }
    }
}
