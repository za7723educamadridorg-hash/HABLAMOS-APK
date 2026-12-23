package org.facilespanol.academy2027.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.BorderStroke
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
import androidx.compose.material.icons.rounded.Bookmark
import androidx.compose.material.icons.rounded.BookmarkBorder
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material.icons.rounded.VolumeUp
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import org.facilespanol.academy2027.data.SentenceItem
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.CreamSurfaceMuted
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun SentencesScreen(
    sentences: List<SentenceItem>,
    onBackHome: () -> Unit,
    onSpeak: (String, Float) -> Unit,
    onToggleSave: (String, Boolean) -> Unit
) {
    var search by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf("جميع الجمل") }
    var selectedLevel by remember { mutableStateOf("الكل") }
    var expandedId by remember { mutableStateOf(sentences.firstOrNull()?.id ?: "") }

    val levels = listOf("الكل", "A1", "A2", "B1", "B2", "C1", "C2")
    val categories = remember(sentences) {
        listOf("جميع الجمل") + sentences.map { it.categoryAr }.distinct()
    }

    val filtered = remember(sentences, search, selectedCategory, selectedLevel) {
        sentences.filter { s ->
            val catOk = selectedCategory == "جميع الجمل" || s.categoryAr == selectedCategory
            val lvlOk = selectedLevel == "الكل" || s.level == selectedLevel
            val q = search.trim().lowercase()
            val qOk = q.isEmpty() ||
                s.spanish.lowercase().contains(q) ||
                s.arabic.contains(q) ||
                s.categoryAr.contains(q)
            catOk && lvlOk && qOk
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // Header card matching screenshot
        item {
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "موسوعة الجمل والتراكيب الأكاديمية",
                            style = MaterialTheme.typography.headlineMedium,
                            color = DarkGreen
                        )
                        Spacer(Modifier.height(4.dp))
                        Text(
                            text = "${sentences.size} جملة حقيقية · النطق المتعدد السرعات · تحليل البناء",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                    }
                    Spacer(Modifier.width(8.dp))
                    BackToHomeButton(onClick = onBackHome)
                }
            }
        }

        // Search
        item {
            OutlinedTextField(
                value = search,
                onValueChange = { search = it },
                placeholder = { Text("ابحث في الجمل والتراكيب (مثال: مطعم، gustaría)...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null, tint = TextSecondary) },
                singleLine = true,
                shape = RoundedCornerShape(18.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedContainerColor = Color.White,
                    unfocusedContainerColor = Color.White,
                    focusedBorderColor = DarkGreen,
                    unfocusedBorderColor = CreamBorder
                ),
                modifier = Modifier.fillMaxWidth()
            )
        }

        // Category Chips
        item {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState()),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                categories.forEach { cat ->
                    FilterCategoryChip(
                        label = cat,
                        selected = selectedCategory == cat,
                        activeColor = DarkGreen,
                        onClick = { selectedCategory = cat }
                    )
                }
            }
        }

        // Level chips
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

        items(filtered, key = { it.id }) { sentence ->
            val isExpanded = expandedId == sentence.id
            Card(
                shape = RoundedCornerShape(22.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                border = BorderStroke(1.dp, if (sentence.saved) GoldPrimary else CreamBorder),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    // Action Row matching screenshot: بطيء / طبيعي / bookmark / level · category
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = CreamSurfaceMuted,
                                border = BorderStroke(1.dp, CreamBorder),
                                modifier = Modifier.clickable { onSpeak(sentence.spanish, 0.6f) }
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text("بطيء", style = MaterialTheme.typography.labelLarge, color = DarkGreen)
                                    Spacer(Modifier.width(4.dp))
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                                }
                            }
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = CreamSurfaceMuted,
                                border = BorderStroke(1.dp, CreamBorder),
                                modifier = Modifier.clickable { onSpeak(sentence.spanish, 1.0f) }
                            ) {
                                Row(
                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 7.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text("طبيعي", style = MaterialTheme.typography.labelLarge, color = DarkGreen)
                                    Spacer(Modifier.width(4.dp))
                                    Icon(Icons.Rounded.VolumeUp, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(16.dp))
                                }
                            }
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = if (sentence.saved) GoldPrimary.copy(alpha = 0.25f) else CreamSurfaceMuted,
                                border = BorderStroke(1.dp, if (sentence.saved) GoldDark else CreamBorder),
                                modifier = Modifier
                                    .size(36.dp)
                                    .clickable { onToggleSave(sentence.id, sentence.saved) }
                            ) {
                                Box(contentAlignment = Alignment.Center) {
                                    Icon(
                                        imageVector = if (sentence.saved) Icons.Rounded.Bookmark else Icons.Rounded.BookmarkBorder,
                                        contentDescription = "حفظ",
                                        tint = if (sentence.saved) GoldDark else DarkGreen,
                                        modifier = Modifier.size(18.dp)
                                    )
                                }
                            }
                        }

                        Text(
                            text = "${sentence.level} · ${sentence.categoryAr}",
                            style = MaterialTheme.typography.labelLarge,
                            color = GoldDark,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Spacer(Modifier.height(12.dp))
                    Text(
                        text = sentence.spanish,
                        style = MaterialTheme.typography.titleLarge,
                        color = DarkGreen,
                        fontWeight = FontWeight.ExtraBold
                    )
                    Spacer(Modifier.height(4.dp))
                    if (sentence.phonetic.isNotBlank()) {
                        Text(
                            text = "/${sentence.phonetic}/",
                            style = MaterialTheme.typography.bodyMedium,
                            color = TextSecondary
                        )
                    }
                    Spacer(Modifier.height(6.dp))
                    Text(
                        text = sentence.arabic,
                        style = MaterialTheme.typography.titleMedium,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )

                    Spacer(Modifier.height(10.dp))
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(CreamSurfaceMuted, RoundedCornerShape(12.dp))
                            .clickable { expandedId = if (isExpanded) "" else sentence.id }
                            .padding(horizontal = 12.dp, vertical = 9.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "تحليل الكلمات في الجملة:",
                            style = MaterialTheme.typography.labelLarge,
                            color = DarkGreen,
                            fontWeight = FontWeight.Bold
                        )
                        Icon(
                            imageVector = if (isExpanded) Icons.Rounded.ExpandLess else Icons.Rounded.ExpandMore,
                            contentDescription = null,
                            tint = DarkGreen
                        )
                    }

                    AnimatedVisibility(visible = isExpanded) {
                        Column(
                            modifier = Modifier.padding(top = 8.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            sentence.breakdown.forEach { b ->
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .background(CreamBackground, RoundedCornerShape(10.dp))
                                        .padding(horizontal = 10.dp, vertical = 7.dp),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(b.word, style = MaterialTheme.typography.bodyLarge, color = DarkGreen, fontWeight = FontWeight.Bold)
                                    Text(b.meaningAr, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                                }
                            }
                            if (sentence.grammarExplanationAr.isNotBlank()) {
                                Card(
                                    shape = RoundedCornerShape(12.dp),
                                    colors = CardDefaults.cardColors(containerColor = GoldSoft),
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Text(
                                        text = sentence.grammarExplanationAr,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = DarkGreen,
                                        modifier = Modifier.padding(10.dp)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        item { Spacer(Modifier.height(14.dp)) }
    }
}
