import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/main.dart';

class LanguageSelect extends StatelessWidget {
  final Function()? onSelected;

  const LanguageSelect({
    super.key,
    this.onSelected,
  });

  @override
  Widget build(BuildContext context) {
    final TextEditingController controller = TextEditingController();
    // essentially disabling any text edit on controller
    controller.addListener(() {
      controller.clear();
    });

    final selectedLanguage =
        _localNameToLanguage(AppLocalizations.of(context).localeName);

    final selectedIconNode = Padding(
      padding: const EdgeInsets.only(left: 8, right: 8),
      child: Row(
        children: [
          Image.asset(
            'icons/${selectedLanguage.code}.png',
            width: 20,
            height: 20,
          ),
          const SizedBox(width: 12),
          Text(selectedLanguage.label),
        ],
      ),
    );

    final List<DropdownMenuEntry<_Language>> languageEntries = [];
    for (final language in _Language.values) {
      languageEntries.add(DropdownMenuEntry<_Language>(
        value: language,
        label: language.label,
        leadingIcon: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image.asset(
              'icons/${language.code}.png',
              width: 20,
              height: 20,
            ),
          ],
        ),
        enabled: language == _Language.english || language == _Language.italian,
      ));
    }

    return DropdownMenu(
      dropdownMenuEntries: languageEntries,
      controller: controller,
      width: 150,
      inputDecorationTheme:
          const InputDecorationTheme(border: InputBorder.none),
      trailingIcon: Row(
        children: [
          selectedIconNode,
          const Icon(Icons.arrow_drop_down),
        ],
      ),
      selectedTrailingIcon: Row(
        children: [
          selectedIconNode,
          const Icon(Icons.arrow_drop_up),
        ],
      ),
      onSelected: (_Language? language) {
        GlobalStateProvider.of(context).setLocale(language?.code);
        onSelected?.call();
      },
    );
  }

  _Language _localNameToLanguage(String localeName) {
    switch (localeName) {
      case 'it':
        return _Language.italian;
      case 'de':
        return _Language.german;
      case 'ru':
        return _Language.russian;
      default:
        return _Language.english;
    }
  }
}

enum _Language {
  italian('it', 'Italiano'),
  german('de', 'Deutsch'),
  english('gb', 'English'),
  russian('ru', 'Русский');

  final String code;
  final String label;

  const _Language(this.code, this.label);
}
