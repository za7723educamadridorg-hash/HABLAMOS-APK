package com.hablamos.app.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Close
import androidx.compose.material.icons.rounded.RadioButtonUnchecked
import androidx.compose.material.icons.rounded.Search
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.hablamos.app.data.CefrLevel
import com.hablamos.app.data.VocabItem
import com.hablamos.app.ui.theme.RoyalEmerald
import com.hablamos.app.ui.theme.RoyalMuted
import com.hablamos.app.ui.theme.RoyalSuccess

@Composable
fun VocabularyScreen(
    words: List<VocabItem>,
    selectedLevel: CefrLevel,
    searchQuery: String,
    onLevelSelected: (CefrLevel) -> Unit,
    onSearchChanged: (String) -> Unit,
    onSpeakSpanish: (String) -> Unit,
    onToggleMastered: (String, Boolean) -> Unit
) {
    Column(modifier = Modifier.fillMaxSize()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            OutlinedTextField(
                value = searchQuery,
                onValueChange = onSearchChanged,
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("ابحث في المفردات الإسبانية والعربية...") },
                leadingIcon = { Icon(Icons.Rounded.Search, contentDescription = null) },
                trailingIcon = {
                    if (searchQuery.isNotEmpty()) {
                        IconButton(onClick = { onSearchChanged("") }) {
                            Icon(Icons.Rounded.Close, contentDescription = "مسح")
                        }
                    }
                },
                singleLine = true,
                shape = RoundedCornerShape(14.dp)
            )

            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(CefrLevel.entries) { level ->
                    FilterChip(
                        selected = selectedLevel == level,
                        onClick = { onLevelSelected(level) },
                        label = { Text(if (level == CefrLevel.ALL) level.labelAr else level.code) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = RoyalEmerald,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }
        }

        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            items(items = words, key = { it.id }) { word ->
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    LevelBadge(level = word.level)
                                    Text(
                                        text = word.categoryAr,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = RoyalMuted
                                    )
                                }
                                Text(
                                    text = word.spanish,
                                    style = MaterialTheme.typography.titleLarge,
                                    color = RoyalEmerald,
                                    fontWeight = FontWeight.Bold
                                )
                                Text(
                                    text = word.arabic,
                                    style = MaterialTheme.typography.titleMedium
                                )
                            }
                            IconButton(onClick = { onSpeakSpanish(word.spanish) }) {
                                Icon(
                                    imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                                    contentDescription = "نطق الكلمة",
                                    tint = RoyalEmerald
                                )
                            }
                            IconButton(onClick = { onToggleMastered(word.id, !word.isMastered) }) {
                                Icon(
                                    imageVector = if (word.isMastered) Icons.Rounded.CheckCircle else Icons.Rounded.RadioButtonUnchecked,
                                    contentDescription = "تحديد كمتقنة",
                                    tint = if (word.isMastered) RoyalSuccess else RoyalMuted,
                                    modifier = Modifier.size(24.dp)
                                )
                            }
                        }

                        if (word.phonetic.isNotBlank()) {
                            Text(
                                text = "النطق: ${word.phonetic}",
                                style = MaterialTheme.typography.labelMedium,
                                color = RoyalMuted
                            )
                        }

                        if (word.exampleEs.isNotBlank()) {
                            Surface(
                                color = Color(0xFFF3F6F4),
                                shape = RoundedCornerShape(10.dp),
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Column(modifier = Modifier.padding(10.dp)) {
                                    Text(
                                        text = word.exampleEs,
                                        style = MaterialTheme.typography.bodyMedium,
                                        fontWeight = FontWeight.SemiBold
                                    )
                                    Text(
                                        text = word.exampleAr,
                                        style = MaterialTheme.typography.bodyMedium,
                                        color = RoyalMuted
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
