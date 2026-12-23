package org.facilespanol.academy2027.ui.screens

import android.graphics.BitmapFactory
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.material.icons.rounded.Edit
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.Notifications
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.RestartAlt
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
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
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import java.io.File
import org.facilespanol.academy2027.BuildConfig
import org.facilespanol.academy2027.data.ProgressSnapshot
import org.facilespanol.academy2027.ui.theme.AppStrings
import org.facilespanol.academy2027.ui.theme.CreamBackground
import org.facilespanol.academy2027.ui.theme.CreamBorder
import org.facilespanol.academy2027.ui.theme.DarkGreen
import org.facilespanol.academy2027.ui.theme.DarkGreenLight
import org.facilespanol.academy2027.ui.theme.DarkGreenMid
import org.facilespanol.academy2027.ui.theme.DarkGreenSoft
import org.facilespanol.academy2027.ui.theme.GoldBright
import org.facilespanol.academy2027.ui.theme.GoldDark
import org.facilespanol.academy2027.ui.theme.GoldPrimary
import org.facilespanol.academy2027.ui.theme.GoldSoft
import org.facilespanol.academy2027.ui.theme.RubyRed
import org.facilespanol.academy2027.ui.theme.TextSecondary

@Composable
fun ProfileScreen(
    strings: AppStrings,
    userName: String,
    appLanguage: String,
    userLevel: String,
    notificationsEnabled: Boolean,
    profilePhotoPath: String,
    progress: ProgressSnapshot,
    onUpdateProfile: (name: String, language: String, level: String) -> Unit,
    onChangeLanguage: (String) -> Unit,
    onToggleNotifications: (Boolean) -> Unit,
    onPickProfilePhoto: (Uri) -> Unit,
    onResetProgress: () -> Unit,
    onBack: () -> Unit
) {
    var showEditDialog by remember { mutableStateOf(false) }
    var showResetDialog by remember { mutableStateOf(false) }
    var showAboutDialog by remember { mutableStateOf(false) }

    val imagePicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        if (uri != null) {
            onPickProfilePhoto(uri)
        }
    }

    val avatarBitmap = remember(profilePhotoPath) {
        if (profilePhotoPath.isNotBlank()) {
            val file = File(profilePhotoPath)
            if (file.exists()) {
                try {
                    BitmapFactory.decodeFile(file.absolutePath)?.asImageBitmap()
                } catch (_: Exception) {
                    null
                }
            } else null
        } else null
    }

    val displayName = userName.trim().ifBlank { strings.studentFallback }
    val initialChar = userName.trim().firstOrNull()?.uppercase()

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        // Profile Header Card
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
                        .padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = strings.profileTitle,
                            style = MaterialTheme.typography.titleLarge,
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = Color.White.copy(alpha = 0.14f),
                            modifier = Modifier.clickable(onClick = onBack)
                        ) {
                            Text(
                                text = strings.backLabel,
                                color = GoldBright,
                                style = MaterialTheme.typography.labelLarge,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    Box(
                        modifier = Modifier
                            .size(76.dp)
                            .clip(CircleShape)
                            .background(GoldSoft)
                            .border(3.dp, GoldBright, CircleShape)
                            .clickable { imagePicker.launch("image/*") },
                        contentAlignment = Alignment.Center
                    ) {
                        if (avatarBitmap != null) {
                            Image(
                                bitmap = avatarBitmap,
                                contentDescription = displayName,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier
                                    .fillMaxSize()
                                    .clip(CircleShape)
                            )
                        } else if (initialChar != null) {
                            Text(
                                text = initialChar,
                                style = MaterialTheme.typography.headlineLarge,
                                color = DarkGreen,
                                fontWeight = FontWeight.ExtraBold
                            )
                        } else {
                            Icon(
                                imageVector = Icons.Rounded.Person,
                                contentDescription = null,
                                tint = DarkGreen,
                                modifier = Modifier.size(38.dp)
                            )
                        }
                    }

                    Spacer(Modifier.height(12.dp))

                    Text(
                        text = displayName,
                        style = MaterialTheme.typography.headlineMedium,
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold
                    )

                    Spacer(Modifier.height(8.dp))

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = Color.White.copy(alpha = 0.15f)
                        ) {
                            Text(
                                text = "${strings.levelLabel}: $userLevel",
                                color = GoldBright,
                                style = MaterialTheme.typography.labelLarge,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                            )
                        }
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = Color.White.copy(alpha = 0.15f)
                        ) {
                            Text(
                                text = when (appLanguage) {
                                    "es" -> "Español"
                                    "en" -> "English"
                                    else -> "العربية"
                                },
                                color = Color.White,
                                style = MaterialTheme.typography.labelLarge,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                            )
                        }
                    }

                    Spacer(Modifier.height(14.dp))

                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = GoldPrimary,
                        modifier = Modifier.clickable { showEditDialog = true }
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 20.dp, vertical = 10.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Edit,
                                contentDescription = null,
                                tint = DarkGreen,
                                modifier = Modifier.size(18.dp)
                            )
                            Text(
                                text = strings.editProfileBtn,
                                color = DarkGreen,
                                style = MaterialTheme.typography.labelLarge,
                                fontWeight = FontWeight.ExtraBold
                            )
                        }
                    }
                }
            }
        }

        // Stats Row
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Icon(Icons.Rounded.Star, contentDescription = null, tint = GoldDark, modifier = Modifier.size(22.dp))
                        Spacer(Modifier.height(8.dp))
                        Text("${progress.totalXp}", style = MaterialTheme.typography.headlineMedium, color = DarkGreen, fontWeight = FontWeight.ExtraBold)
                        Text(strings.xpLabel, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                }
                Card(
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    Column(modifier = Modifier.padding(16.dp)) {
                        Icon(Icons.Rounded.LocalFireDepartment, contentDescription = null, tint = RubyRed, modifier = Modifier.size(22.dp))
                        Spacer(Modifier.height(8.dp))
                        Text("${progress.streakDays}", style = MaterialTheme.typography.headlineMedium, color = DarkGreen, fontWeight = FontWeight.ExtraBold)
                        Text(strings.streakLabel, style = MaterialTheme.typography.bodyMedium, color = TextSecondary)
                    }
                }
            }
        }

        // Settings Card
        item {
            Card(
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 8.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier.padding(18.dp),
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    Text(
                        text = strings.settingsTitle,
                        style = MaterialTheme.typography.titleLarge,
                        color = DarkGreen,
                        fontWeight = FontWeight.Bold
                    )

                    // Language switch
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Icon(Icons.Rounded.Language, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(20.dp))
                            Text(strings.languageLabel, style = MaterialTheme.typography.titleSmall, color = DarkGreen)
                        }
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            listOf("ar" to "العربية", "es" to "Español", "en" to "English").forEach { (code, label) ->
                                val active = appLanguage == code
                                Surface(
                                    shape = RoundedCornerShape(14.dp),
                                    color = if (active) DarkGreen else DarkGreenSoft,
                                    modifier = Modifier
                                        .weight(1f)
                                        .clickable { onChangeLanguage(code) }
                                ) {
                                    Text(
                                        text = label,
                                        color = if (active) GoldBright else DarkGreen,
                                        style = MaterialTheme.typography.labelLarge,
                                        textAlign = TextAlign.Center,
                                        maxLines = 1,
                                        modifier = Modifier.padding(vertical = 10.dp)
                                    )
                                }
                            }
                        }
                    }

                    // Notifications toggle
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            Icon(Icons.Rounded.Notifications, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(20.dp))
                            Text(strings.notificationsLabel, style = MaterialTheme.typography.titleSmall, color = DarkGreen)
                        }
                        Switch(
                            checked = notificationsEnabled,
                            onCheckedChange = onToggleNotifications,
                            colors = SwitchDefaults.colors(
                                checkedThumbColor = GoldBright,
                                checkedTrackColor = DarkGreen
                            )
                        )
                    }

                    // About row
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = CreamBackground,
                        border = BorderStroke(1.dp, CreamBorder),
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { showAboutDialog = true }
                    ) {
                        Row(
                            modifier = Modifier.padding(14.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Icon(Icons.Rounded.Info, contentDescription = null, tint = DarkGreen, modifier = Modifier.size(20.dp))
                            Text(strings.aboutLabel, style = MaterialTheme.typography.titleSmall, color = DarkGreen)
                        }
                    }
                }
            }
        }

        // Reset progress
        item {
            OutlinedButton(
                onClick = { showResetDialog = true },
                border = BorderStroke(1.5.dp, RubyRed),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Icon(Icons.Rounded.RestartAlt, contentDescription = null, tint = RubyRed)
                Spacer(Modifier.width(8.dp))
                Text(strings.resetProgressBtn, color = RubyRed, fontWeight = FontWeight.Bold)
            }
        }

        item { Spacer(Modifier.height(8.dp)) }
    }

    if (showEditDialog) {
        var draftName by remember { mutableStateOf(userName) }
        var draftLang by remember { mutableStateOf(appLanguage) }
        var draftLevel by remember { mutableStateOf(userLevel) }

        AlertDialog(
            onDismissRequest = { showEditDialog = false },
            containerColor = Color.White,
            title = { Text(strings.editProfileTitle, color = DarkGreen, fontWeight = FontWeight.ExtraBold) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedTextField(
                        value = draftName,
                        onValueChange = { draftName = it },
                        label = { Text(strings.nameLabel) },
                        singleLine = true,
                        shape = RoundedCornerShape(14.dp),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = DarkGreen,
                            unfocusedBorderColor = CreamBorder
                        ),
                        modifier = Modifier.fillMaxWidth()
                    )
                    Text(strings.languageLabel, fontWeight = FontWeight.Bold, color = DarkGreen)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf("ar" to "العربية", "es" to "Español", "en" to "English").forEach { (code, label) ->
                            val active = draftLang == code
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = if (active) DarkGreen else CreamBackground,
                                border = BorderStroke(1.dp, if (active) GoldPrimary else CreamBorder),
                                modifier = Modifier
                                    .weight(1f)
                                    .clickable { draftLang = code }
                            ) {
                                Text(
                                    text = label,
                                    color = if (active) GoldBright else DarkGreen,
                                    style = MaterialTheme.typography.labelMedium,
                                    textAlign = TextAlign.Center,
                                    maxLines = 1,
                                    modifier = Modifier.padding(vertical = 8.dp)
                                )
                            }
                        }
                    }
                    Text(strings.levelLabel, fontWeight = FontWeight.Bold, color = DarkGreen)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        listOf("A1", "A2", "B1", "B2").forEach { lvl ->
                            val active = draftLevel == lvl
                            Surface(
                                shape = RoundedCornerShape(12.dp),
                                color = if (active) GoldPrimary else CreamBackground,
                                border = BorderStroke(1.dp, if (active) GoldPrimary else CreamBorder),
                                modifier = Modifier
                                    .weight(1f)
                                    .clickable { draftLevel = lvl }
                            ) {
                                Text(
                                    text = lvl,
                                    color = DarkGreen,
                                    fontWeight = FontWeight.Bold,
                                    textAlign = TextAlign.Center,
                                    modifier = Modifier.padding(vertical = 8.dp)
                                )
                            }
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(
                    onClick = {
                        onUpdateProfile(draftName.trim(), draftLang, draftLevel)
                        showEditDialog = false
                    }
                ) {
                    Text(strings.saveLabel, color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                TextButton(onClick = { showEditDialog = false }) {
                    Text(strings.cancelLabel, color = TextSecondary)
                }
            }
        )
    }

    if (showAboutDialog) {
        AlertDialog(
            onDismissRequest = { showAboutDialog = false },
            containerColor = Color.White,
            title = { Text(strings.aboutLabel, color = DarkGreen, fontWeight = FontWeight.ExtraBold) },
            text = { Text(strings.aboutBodyFmt(BuildConfig.VERSION_NAME), color = TextSecondary) },
            confirmButton = {
                TextButton(onClick = { showAboutDialog = false }) {
                    Text(strings.closeLabel, color = DarkGreen, fontWeight = FontWeight.Bold)
                }
            }
        )
    }

    if (showResetDialog) {
        AlertDialog(
            onDismissRequest = { showResetDialog = false },
            containerColor = Color.White,
            title = { Text(strings.resetConfirmTitle, color = RubyRed, fontWeight = FontWeight.ExtraBold) },
            text = { Text(strings.resetConfirmBody, color = TextSecondary) },
            confirmButton = {
                TextButton(
                    onClick = {
                        onResetProgress()
                        showResetDialog = false
                    }
                ) {
                    Text(strings.confirmLabel, color = RubyRed, fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                TextButton(onClick = { showResetDialog = false }) {
                    Text(strings.cancelLabel, color = DarkGreen)
                }
            }
        )
    }
}
